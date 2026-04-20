/**
 * Battle City - 1985原版复刻
 * 游戏主类
 */

// 原版常量
const TILE_SIZE = 16;          // 每格16像素
const GRID_WIDTH = 13;          // 13列
const GRID_HEIGHT = 15;         // 15行
const CANVAS_WIDTH = 256;       // 原版宽度
const CANVAS_HEIGHT = 240;      // 原版高度
const DISPLAY_SCALE = 2;        // 显示放大倍数

// 游戏状态
const STATE = {
    TITLE: 'title',             // 标题画面
    ROUND_START: 'round_start',  // 关卡开始 (ROUND X)
    PLAYING: 'playing',          // 游戏中
    STAGE_COMPLETE: 'stage_complete', // 关卡完成
    GAME_OVER: 'game_over',      // 游戏结束
    BATTLE_CITY: 'battle_city'   // BATTLE CITY标题
};

// 方向
const DIR = {
    UP: 0, RIGHT: 1, DOWN: 2, LEFT: 3
};

const DIR_DX = [0, 1, 0, -1];
const DIR_DY = [-1, 0, 1, 0];

export { TILE_SIZE, GRID_WIDTH, GRID_HEIGHT, CANVAS_WIDTH, CANVAS_HEIGHT, DISPLAY_SCALE, STATE, DIR, DIR_DX, DIR_DY };

export class Game {
    constructor(canvas, renderer, input, sound) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.renderer = renderer;
        this.input = input;
        this.sound = sound;

        // 游戏状态
        this.state = STATE.TITLE;
        this.stateTimer = 0;

        // 分数
        this.score = 0;
        this.hiScore = parseInt(localStorage.getItem('battleCityHiScore') || '0');

        // 生命
        this.lives = 3;

        // 关卡 (0索引)
        this.round = 0;
        this.maxRounds = 3;

        // 玩家坦克
        this.player = null;
        this.playerSpawnX = 6;
        this.playerSpawnY = 13;

        // 敌人数组
        this.enemies = [];
        this.enemySpawnPoints = [
            {x: 0, y: 0}, {x: 6, y: 0}, {x: 12, y: 0}
        ];

        // 敌人管理
        this.enemiesInLevel = 20;      // 每关20个敌人
        this.enemiesSpawned = 0;        // 已生成
        this.enemiesDestroyed = 0;     // 已消灭
        this.enemiesPerWave = 4;        // 每波4个
        this.maxEnemiesOnScreen = 4;    // 屏幕上最多4个
        this.spawnInterval = 50;       // 生成间隔(帧) - 原版约0.8秒
        this.spawnTimer = 0;

        // 子弹数组
        this.bullets = [];

        // 爆炸效果
        this.explosions = [];

        // 地图数据
        this.map = null;
        this.mapData = null;           // 当前关卡地图

        // 基地
        this.baseX = 6;
        this.baseY = 14;
        this.baseAlive = true;

        // 砖墙可破坏 - 记录每个砖墙的生命值
        this.brickWalls = [];

        // 暂停
        this.paused = false;

        // 帧计数
        this.frame = 0;

        // 坦克速度 (原版数值)
        this.playerSpeed = 2;
        this.enemySpeed = 1;

        // 射击冷却
        this.shootCooldown = 0;
        this.shootInterval = 15;       // 原版约15帧

        // 绑定
        this.update = this.update.bind(this);
    }

    start() {
        // 设置画布
        this.ctx.imageSmoothingEnabled = false;
        this.canvas.style.imageRendering = 'pixelated';

        // 输入处理
        this.setupInput();

        // 启动游戏循环
        requestAnimationFrame(this.update);

        this.sound.playStart();
    }

    setupInput() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'p' || e.key === 'P') {
                if (this.state === STATE.PLAYING) {
                    this.paused = !this.paused;
                }
                return;
            }
            if (e.key === 'r' || e.key === 'R') {
                this.resetGame();
                return;
            }
            if (this.state === STATE.TITLE || this.state === STATE.BATTLE_CITY) {
                if (e.key === 'Enter' || e.key === ' ') {
                    this.startRound();
                }
            }
            if (this.state === STATE.GAME_OVER || this.state === STATE.STAGE_COMPLETE) {
                if (e.key === 'Enter' || e.key === ' ') {
                    this.nextState();
                }
            }
            if (this.state === STATE.ROUND_START) {
                if (e.key === 'Enter' || e.key === ' ') {
                    this.beginPlaying();
                }
            }
        });
    }

    resetGame() {
        this.score = 0;
        this.lives = 3;
        this.round = 0;
        this.state = STATE.TITLE;
        this.enemies = [];
        this.bullets = [];
        this.explosions = [];
    }

    startRound() {
        this.state = STATE.ROUND_START;
        this.stateTimer = 180;  // 3秒
        this.round++;           // 1-indexed
        this.sound.playRoundStart();
    }

    beginPlaying() {
        this.state = STATE.PLAYING;
        this.initLevel();
    }

    nextState() {
        if (this.state === STATE.GAME_OVER) {
            this.resetGame();
        } else if (this.state === STATE.STAGE_COMPLETE) {
            if (this.round < this.maxRounds) {
                this.round++;
                this.state = STATE.ROUND_START;
                this.stateTimer = 180;
            } else {
                // 通关
                this.round = 1;
                this.state = STATE.BATTLE_CITY;
            }
        }
    }

    initLevel() {
        // 加载关卡地图
        this.loadLevel(this.round - 1);

        // 重置敌人数
        this.enemiesSpawned = 0;
        this.enemiesDestroyed = 0;
        this.spawnTimer = this.spawnInterval; // 立即可以生成

        // 清空
        this.enemies = [];
        this.bullets = [];
        this.explosions = [];

        // 基地
        this.baseAlive = true;

        // 初始化砖墙数据
        this.initBrickWalls();

        // 创建玩家
        this.player = {
            x: this.playerSpawnX * TILE_SIZE,
            y: this.playerSpawnY * TILE_SIZE,
            dir: DIR.UP,
            alive: true,
            shootTimer: 0,
            animFrame: 0
        };

        this.updateUI();
    }

    loadLevel(levelIndex) {
        // 原版关卡布局
        const levels = [
            // 第1关
            this.createLevel1(),
            // 第2关
            this.createLevel2(),
            // 第3关
            this.createLevel3()
        ];
        this.mapData = levels[levelIndex % 3];
    }

    createLevel1() {
        // 原版第1关布局
        const map = [];
        for (let y = 0; y < GRID_HEIGHT; y++) {
            map[y] = [];
            for (let x = 0; x < GRID_WIDTH; x++) {
                map[y][x] = 0; // 空地
            }
        }

        // 边界墙
        for (let x = 0; x < GRID_WIDTH; x++) {
            map[0][x] = 2; // 顶部钢铁
            map[GRID_HEIGHT-1][x] = 2; // 底部钢铁
        }
        for (let y = 0; y < GRID_HEIGHT; y++) {
            map[y][0] = 2; // 左边钢铁
            map[y][GRID_WIDTH-1] = 2; // 右边钢铁
        }

        // 中间砖墙
        // 第四行
        map[3][5] = 1; map[3][6] = 1; map[3][7] = 1;
        // 第五行 - 敌人出生点
        map[4][1] = 1; map[4][2] = 1;
        map[4][5] = 1; map[4][6] = 1; map[4][7] = 1;
        map[4][10] = 1; map[4][11] = 1;
        // 第六行
        map[5][5] = 1; map[5][6] = 1; map[5][7] = 1;
        // 第八行
        map[7][3] = 1; map[7][4] = 1; map[7][8] = 1; map[7][9] = 1;
        // 第九行
        map[8][3] = 1; map[8][4] = 1; map[8][8] = 1; map[8][9] = 1;
        // 第十一行
        map[10][5] = 1; map[10][6] = 1; map[10][7] = 1;

        // 基地 - 第14行中间
        map[14][6] = 4; map[14][7] = 4;

        // 玩家出生点上方保护墙
        map[12][5] = 1; map[12][6] = 1; map[12][7] = 1; map[12][8] = 1;

        return map;
    }

    createLevel2() {
        const map = [];
        for (let y = 0; y < GRID_HEIGHT; y++) {
            map[y] = [];
            for (let x = 0; x < GRID_WIDTH; x++) {
                map[y][x] = 0;
            }
        }

        // 边界
        for (let x = 0; x < GRID_WIDTH; x++) {
            map[0][x] = 2;
            map[GRID_HEIGHT-1][x] = 2;
        }
        for (let y = 0; y < GRID_HEIGHT; y++) {
            map[y][0] = 2;
            map[y][GRID_WIDTH-1] = 2;
        }

        // 对称布局
        // 中间垂直墙
        for (let y = 2; y < 6; y++) {
            map[y][6] = 1; map[y][7] = 1;
        }
        for (let y = 8; y < 12; y++) {
            map[y][6] = 1; map[y][7] = 1;
        }

        // 两侧
        map[3][2] = 1; map[3][10] = 1;
        map[4][3] = 1; map[4][4] = 1; map[4][8] = 1; map[4][9] = 1;
        map[5][4] = 1; map[5][8] = 1;
        map[6][4] = 1; map[6][8] = 1;

        // 底部
        map[11][3] = 1; map[11][4] = 1; map[11][8] = 1; map[11][9] = 1;

        // 基地
        map[14][6] = 4; map[14][7] = 4;

        return map;
    }

    createLevel3() {
        const map = [];
        for (let y = 0; y < GRID_HEIGHT; y++) {
            map[y] = [];
            for (let x = 0; x < GRID_WIDTH; x++) {
                map[y][x] = 0;
            }
        }

        // 边界
        for (let x = 0; x < GRID_WIDTH; x++) {
            map[0][x] = 2;
            map[GRID_HEIGHT-1][x] = 2;
        }
        for (let y = 0; y < GRID_HEIGHT; y++) {
            map[y][0] = 2;
            map[y][GRID_WIDTH-1] = 2;
        }

        // 迷宫布局
        for (let x = 2; x < 5; x++) map[2][x] = 1;
        for (let x = 8; x < 11; x++) map[2][x] = 1;

        for (let x = 3; x < 6; x++) map[4][x] = 1;
        for (let x = 7; x < 10; x++) map[4][x] = 1;

        map[5][2] = 1; map[5][10] = 1;
        map[6][2] = 1; map[6][10] = 1;

        for (let x = 4; x < 7; x++) map[6][x] = 1;
        for (let x = 7; x < 10; x++) map[6][x] = 1;

        for (let x = 2; x < 5; x++) map[8][x] = 1;
        for (let x = 8; x < 11; x++) map[8][x] = 1;

        map[9][4] = 1; map[9][5] = 1; map[9][7] = 1; map[9][8] = 1;

        for (let x = 3; x < 6; x++) map[11][x] = 1;
        for (let x = 7; x < 10; x++) map[11][x] = 1;

        // 基地
        map[14][6] = 4; map[14][7] = 4;

        return map;
    }

    initBrickWalls() {
        this.brickWalls = [];
        for (let y = 0; y < GRID_HEIGHT; y++) {
            this.brickWalls[y] = [];
            for (let x = 0; x < GRID_WIDTH; x++) {
                if (this.mapData[y][x] === 1) {
                    this.brickWalls[y][x] = 1; // 1次射击可摧毁
                }
            }
        }
    }

    update(timestamp) {
        this.frame++;

        switch (this.state) {
            case STATE.TITLE:
                this.updateTitle();
                break;
            case STATE.BATTLE_CITY:
                this.updateBattleCityTitle();
                break;
            case STATE.ROUND_START:
                this.updateRoundStart();
                break;
            case STATE.PLAYING:
                if (!this.paused) {
                    this.updatePlaying();
                }
                break;
            case STATE.STAGE_COMPLETE:
                this.updateStageComplete();
                break;
            case STATE.GAME_OVER:
                this.updateGameOver();
                break;
        }

        this.render();
        requestAnimationFrame(this.update);
    }

    updateTitle() {
        // 标题画面动画
    }

    updateBattleCityTitle() {
        // BATTLE CITY标题
    }

    updateRoundStart() {
        this.stateTimer--;
        if (this.stateTimer <= 0) {
            this.beginPlaying();
        }
    }

    updatePlaying() {
        this.updatePlayer();
        this.updateEnemies();
        this.updateBullets();
        this.updateSpawns();
        this.updateExplosions();
        this.checkCollisions();
        this.checkWinCondition();
        this.checkLoseCondition();
    }

    updatePlayer() {
        if (!this.player || !this.player.alive) return;

        const p = this.player;
        const input = this.input.get();

        // 移动
        let dx = 0, dy = 0;
        let newDir = p.dir;

        if (input.up) { dy = -this.playerSpeed; newDir = DIR.UP; }
        else if (input.down) { dy = this.playerSpeed; newDir = DIR.DOWN; }
        else if (input.left) { dx = -this.playerSpeed; newDir = DIR.LEFT; }
        else if (input.right) { dx = this.playerSpeed; newDir = DIR.RIGHT; }

        if (dx !== 0 || dy !== 0) {
            p.dir = newDir;
            p.animFrame = (p.animFrame + 1) % 4;

            // 尝试移动
            const newX = p.x + dx;
            const newY = p.y + dy;

            if (!this.checkCollision(newX, newY, true)) {
                p.x = Math.max(TILE_SIZE, Math.min(newX, (GRID_WIDTH - 2) * TILE_SIZE));
                p.y = Math.max(TILE_SIZE, Math.min(newY, (GRID_HEIGHT - 2) * TILE_SIZE));
            }
        }

        // 射击
        if (p.shootTimer > 0) p.shootTimer--;
        if (input.shoot && p.shootTimer === 0) {
            this.playerShoot();
            p.shootTimer = this.shootInterval;
        }
    }

    playerShoot() {
        if (!this.player || !this.player.alive) return;

        const p = this.player;
        const bx = p.x + 8 + DIR_DX[p.dir] * 8;
        const by = p.y + 8 + DIR_DY[p.dir] * 8;

        this.bullets.push({
            x: bx,
            y: by,
            dir: p.dir,
            owner: 'player',
            speed: 4
        });

        this.sound.playShoot();
    }

    updateEnemies() {
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const e = this.enemies[i];

            // AI决策
            this.updateEnemyAI(e);

            // 移动
            const speed = e.type === 'fast' ? 2 : (e.type === 'armored' ? 1 : 1.5);
            const newX = e.x + DIR_DX[e.dir] * speed;
            const newY = e.y + DIR_DY[e.dir] * speed;

            if (!this.checkCollision(newX, newY, false)) {
                e.x = newX;
                e.y = newY;
            } else {
                // 撞墙了，换方向
                e.dir = this.getRandomDir(e.dir);
            }

            // 边界检查
            e.x = Math.max(TILE_SIZE, Math.min(e.x, (GRID_WIDTH - 2) * TILE_SIZE));
            e.y = Math.max(TILE_SIZE, Math.min(e.y, (GRID_HEIGHT - 2) * TILE_SIZE));

            // 射击
            e.shootTimer--;
            if (e.shootTimer <= 0 && Math.random() < 0.02) {
                this.enemyShoot(e);
                e.shootTimer = 30 + Math.floor(Math.random() * 60);
            }

            // 检查死亡
            if (!e.alive) {
                this.addExplosion(e.x + 8, e.y + 8);
                this.enemies.splice(i, 1);
                this.enemiesDestroyed++;
                this.score += 100;
                this.sound.playExplosion();
            }
        }
    }

    updateEnemyAI(e) {
        // 简单AI：随机改变方向
        e.aiTimer++;
        if (e.aiTimer > 30) {
            e.aiTimer = 0;
            if (Math.random() < 0.3) {
                e.dir = this.getRandomDir(e.dir);
            }
        }

        // 如果撞墙了
        if (e.stuckTimer > 5) {
            e.dir = this.getRandomDir(e.dir);
            e.stuckTimer = 0;
        }

        // 检查是否卡住
        if (e.lastX === e.x && e.lastY === e.y) {
            e.stuckTimer++;
        } else {
            e.stuckTimer = 0;
        }
        e.lastX = e.x;
        e.lastY = e.y;
    }

    getRandomDir(currentDir) {
        const dirs = [DIR.UP, DIR.RIGHT, DIR.DOWN, DIR.LEFT];
        const valid = dirs.filter(d => d !== currentDir);
        return valid[Math.floor(Math.random() * valid.length)];
    }

    enemyShoot(e) {
        const bx = e.x + 8 + DIR_DX[e.dir] * 8;
        const by = e.y + 8 + DIR_DY[e.dir] * 8;

        this.bullets.push({
            x: bx,
            y: by,
            dir: e.dir,
            owner: 'enemy',
            speed: 3
        });

        this.sound.playShoot();
    }

    updateBullets() {
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const b = this.bullets[i];

            // 移动
            b.x += DIR_DX[b.dir] * b.speed;
            b.y += DIR_DY[b.dir] * b.speed;

            // 边界
            if (b.x < 0 || b.x > CANVAS_WIDTH || b.y < 0 || b.y > CANVAS_HEIGHT) {
                this.bullets.splice(i, 1);
                continue;
            }

            // 碰撞地图
            const tileX = Math.floor(b.x / TILE_SIZE);
            const tileY = Math.floor(b.y / TILE_SIZE);

            if (tileX < 1 || tileX >= GRID_WIDTH - 1 || tileY < 1 || tileY >= GRID_HEIGHT - 1) {
                this.bullets.splice(i, 1);
                continue;
            }

            const tile = this.mapData[tileY][tileX];

            if (tile === 1) { // 砖墙
                this.destroyBrick(tileX, tileY);
                this.addExplosion(b.x, b.y);
                this.bullets.splice(i, 1);
                this.sound.playHit();
                continue;
            }

            if (tile === 2) { // 钢铁墙
                this.addExplosion(b.x, b.y);
                this.bullets.splice(i, 1);
                this.sound.playHit();
                continue;
            }

            if (tile === 4 && b.owner === 'enemy') { // 基地
                this.baseAlive = false;
                this.mapData[tileY][tileX] = 0;
                this.addExplosion(b.x, b.y);
                this.bullets.splice(i, 1);
                this.sound.playExplosion();
                continue;
            }
        }
    }

    destroyBrick(x, y) {
        if (this.brickWalls[y] && this.brickWalls[y][x] > 0) {
            this.brickWalls[y][x]--;
            if (this.brickWalls[y][x] <= 0) {
                this.mapData[y][x] = 0;
            }
        }
    }

    updateSpawns() {
        if (this.enemiesSpawned >= this.enemiesInLevel) return;
        if (this.enemies.length >= this.maxEnemiesOnScreen) return;

        this.spawnTimer++;
        if (this.spawnTimer >= this.spawnInterval) {
            this.spawnTimer = 0;

            // 找到空闲的出生点
            const spawns = this.enemySpawnPoints.filter(sp => {
                const x = sp.x * TILE_SIZE;
                const y = sp.y * TILE_SIZE;
                return !this.isPositionOccupied(x, y);
            });

            // 每波生成最多4个敌人
            const toSpawn = Math.min(
                this.enemiesPerWave,
                this.enemiesInLevel - this.enemiesSpawned,
                spawns.length,
                this.maxEnemiesOnScreen - this.enemies.length
            );

            for (let i = 0; i < toSpawn && spawns.length > 0; i++) {
                const idx = Math.floor(Math.random() * spawns.length);
                const sp = spawns.splice(idx, 1)[0];
                const type = ['basic', 'fast', 'armored'][Math.floor(Math.random() * 3)];

                this.enemies.push({
                    x: sp.x * TILE_SIZE,
                    y: sp.y * TILE_SIZE,
                    dir: DIR.DOWN,
                    type: type,
                    alive: true,
                    shootTimer: 60,
                    aiTimer: 0,
                    stuckTimer: 0,
                    lastX: 0,
                    lastY: 0
                });

                this.enemiesSpawned++;
            }
        }
    }

    isPositionOccupied(x, y) {
        // 检查玩家
        if (this.player && this.player.alive) {
            if (Math.abs(this.player.x - x) < TILE_SIZE && Math.abs(this.player.y - y) < TILE_SIZE) {
                return true;
            }
        }
        // 检查其他敌人
        for (const e of this.enemies) {
            if (Math.abs(e.x - x) < TILE_SIZE && Math.abs(e.y - y) < TILE_SIZE) {
                return true;
            }
        }
        return false;
    }

    checkCollision(x, y, isPlayer) {
        // 检查四个角
        const corners = [
            {x: x + 2, y: y + 2},
            {x: x + 14, y: y + 2},
            {x: x + 2, y: y + 14},
            {x: x + 14, y: y + 14}
        ];

        for (const corner of corners) {
            const tx = Math.floor(corner.x / TILE_SIZE);
            const ty = Math.floor(corner.y / TILE_SIZE);

            if (tx < 0 || tx >= GRID_WIDTH || ty < 0 || ty >= GRID_HEIGHT) {
                return true;
            }

            const tile = this.mapData[ty][tx];
            if (tile === 1 || tile === 2) { // 砖墙或钢铁
                return true;
            }
        }
        return false;
    }

    checkCollisions() {
        // 玩家子弹 vs 敌人
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const b = this.bullets[i];
            if (b.owner !== 'player') continue;

            for (const e of this.enemies) {
                if (!e.alive) continue;
                if (b.x > e.x && b.x < e.x + 16 && b.y > e.y && b.y < e.y + 16) {
                    // 击中
                    if (e.type === 'armored') {
                        e.type = 'basic'; // 护甲减少
                    } else {
                        e.alive = false;
                    }
                    this.bullets.splice(i, 1);
                    break;
                }
            }
        }

        // 敌人子弹 vs 玩家
        if (this.player && this.player.alive) {
            for (let i = this.bullets.length - 1; i >= 0; i--) {
                const b = this.bullets[i];
                if (b.owner !== 'enemy') continue;

                if (b.x > this.player.x && b.x < this.player.x + 16 &&
                    b.y > this.player.y && b.y < this.player.y + 16) {
                    // 玩家被击中
                    this.playerHit();
                    this.bullets.splice(i, 1);
                    break;
                }
            }
        }
    }

    playerHit() {
        this.addExplosion(this.player.x + 8, this.player.y + 8);
        this.sound.playExplosion();
        this.lives--;

        if (this.lives <= 0) {
            this.player.alive = false;
            this.state = STATE.GAME_OVER;
            if (this.score > this.hiScore) {
                this.hiScore = this.score;
                localStorage.setItem('battleCityHiScore', this.hiScore.toString());
            }
        } else {
            // 重生
            this.player.x = this.playerSpawnX * TILE_SIZE;
            this.player.y = this.playerSpawnY * TILE_SIZE;
            this.player.dir = DIR.UP;
            this.player.shootTimer = 60;
        }
    }

    addExplosion(x, y) {
        this.explosions.push({
            x: x,
            y: y,
            frame: 0,
            maxFrames: 15
        });
    }

    updateExplosions() {
        for (let i = this.explosions.length - 1; i >= 0; i--) {
            this.explosions[i].frame++;
            if (this.explosions[i].frame >= this.explosions[i].maxFrames) {
                this.explosions.splice(i, 1);
            }
        }
    }

    checkWinCondition() {
        if (this.enemiesSpawned >= this.enemiesInLevel && this.enemies.length === 0) {
            this.state = STATE.STAGE_COMPLETE;
            this.sound.playStageComplete();
        }
    }

    checkLoseCondition() {
        if (!this.baseAlive) {
            this.state = STATE.GAME_OVER;
            if (this.score > this.hiScore) {
                this.hiScore = this.score;
                localStorage.setItem('battleCityHiScore', this.hiScore.toString());
            }
        }
    }

    updateStageComplete() {
        // 等待输入
    }

    updateGameOver() {
        // 等待输入
    }

    updateUI() {
        document.getElementById('scoreDisplay').textContent = `SCORE:${this.score}`;
        document.getElementById('hiScoreDisplay').textContent = `HI-SCORE:${this.hiScore}`;
        document.getElementById('levelDisplay').textContent = `ROUND ${this.round}`;
        document.getElementById('livesDisplay').textContent = `LIVES:${this.lives}`;
    }

    render() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        switch (this.state) {
            case STATE.TITLE:
                this.renderTitle();
                break;
            case STATE.BATTLE_CITY:
                this.renderBattleCityTitle();
                break;
            case STATE.ROUND_START:
                this.renderRoundStart();
                break;
            case STATE.PLAYING:
                this.renderGame();
                if (this.paused) this.renderPause();
                break;
            case STATE.STAGE_COMPLETE:
                this.renderGame();
                this.renderStageComplete();
                break;
            case STATE.GAME_OVER:
                this.renderGame();
                this.renderGameOver();
                break;
        }
    }

    renderTitle() {
        // 经典标题画面
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // 坦克图标
        this.ctx.fillStyle = '#4CAF50';
        this.ctx.fillRect(80, 60, 24, 24);
        this.ctx.fillStyle = '#F44336';
        this.ctx.fillRect(152, 60, 24, 24);

        // 标题文字
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('BATTLE', CANVAS_WIDTH/2, 120);
        this.ctx.fillText('CITY', CANVAS_WIDTH/2, 135);

        // 按开始
        if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillStyle = '#FFF';
            this.ctx.fillText('PRESS ENTER', CANVAS_WIDTH/2, 180);
        }

        // 版权
        this.ctx.fillStyle = '#666';
        this.ctx.font = '6px "Press Start 2P", monospace';
        this.ctx.fillText('1985 NAMCO', CANVAS_WIDTH/2, 220);
    }

    renderBattleCityTitle() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // 大标题
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '12px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('BATTLE', CANVAS_WIDTH/2, 100);
        this.ctx.fillText('CITY', CANVAS_WIDTH/2, 120);

        // 得分
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.fillText(`SCORE ${this.score}`, CANVAS_WIDTH/2, 160);

        // 按开始
        if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillStyle = '#FFF';
            this.ctx.fillText('PRESS ENTER', CANVAS_WIDTH/2, 200);
        }
    }

    renderRoundStart() {
        this.renderGame();

        // 半透明覆盖
        this.ctx.fillStyle = 'rgba(0,0,0,0.7)';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '10px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`ROUND ${this.round}`, CANVAS_WIDTH/2, CANVAS_HEIGHT/2 - 10);

        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.fillText('GET READY!', CANVAS_WIDTH/2, CANVAS_HEIGHT/2 + 20);
    }

    renderGame() {
        // 渲染地图
        this.renderMap();

        // 渲染基地
        this.renderBase();

        // 渲染敌人
        for (const e of this.enemies) {
            this.renderEnemy(e);
        }

        // 渲染玩家
        if (this.player && this.player.alive) {
            this.renderPlayer();
        }

        // 渲染子弹
        for (const b of this.bullets) {
            this.renderBullet(b);
        }

        // 渲染爆炸
        for (const exp of this.explosions) {
            this.renderExplosion(exp);
        }
    }

    renderMap() {
        for (let y = 0; y < GRID_HEIGHT; y++) {
            for (let x = 0; x < GRID_WIDTH; x++) {
                const tile = this.mapData[y][x];
                const px = x * TILE_SIZE;
                const py = y * TILE_SIZE;

                if (tile === 1) { // 砖墙
                    this.renderBrick(px, py);
                } else if (tile === 2) { // 钢铁
                    this.renderSteel(px, py);
                }
            }
        }
    }

    renderBrick(x, y) {
        // 砖墙基础色
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // 砖块纹理 - 2x2排列
        this.ctx.fillStyle = '#A0522D';
        this.ctx.fillRect(x+1, y+1, 6, 6);
        this.ctx.fillRect(x+9, y+1, 6, 6);
        this.ctx.fillRect(x+1, y+9, 6, 6);
        this.ctx.fillRect(x+9, y+9, 6, 6);

        // 砖缝
        this.ctx.fillStyle = '#5D3A1A';
        this.ctx.fillRect(x+8, y, 1, TILE_SIZE);
        this.ctx.fillRect(x, y+8, TILE_SIZE, 1);
    }

    renderSteel(x, y) {
        this.ctx.fillStyle = '#708090';
        this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
        this.ctx.fillStyle = '#A9A9A9';
        this.ctx.fillRect(x+2, y+2, 5, 5);
        this.ctx.fillRect(x+9, y+9, 5, 5);
        this.ctx.fillStyle = '#4A4A4A';
        this.ctx.fillRect(x+7, y+3, 2, 10);
        this.ctx.fillRect(x+3, y+7, 10, 2);
    }

    renderBase() {
        if (!this.baseAlive) return;

        const x = this.baseX * TILE_SIZE;
        const y = this.baseY * TILE_SIZE;

        // 基地 - 白色方块带边框
        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+2, y+2, 12, 12);
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(x+3, y+3, 10, 10);
        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+4, y+4, 8, 8);

        // 旗帜图标
        this.ctx.fillStyle = '#FFD700';
        this.ctx.fillRect(x+7, y-2, 2, 6);
        this.ctx.fillStyle = '#FF0000';
        this.ctx.fillRect(x+9, y-2, 5, 4);
    }

    renderPlayer() {
        const p = this.player;
        const x = Math.floor(p.x);
        const y = Math.floor(p.y);

        // 坦克主体 - 绿色
        this.ctx.fillStyle = '#4CAF50';
        this.ctx.fillRect(x+2, y+2, 12, 12);

        // 履带
        this.ctx.fillStyle = '#2E7D32';
        this.ctx.fillRect(x, y+2, 3, 12);
        this.ctx.fillRect(x+13, y+2, 3, 12);

        // 炮塔
        this.ctx.fillStyle = '#388E3C';
        this.ctx.beginPath();
        this.ctx.arc(x+8, y+8, 4, 0, Math.PI * 2);
        this.ctx.fill();

        // 炮管
        this.ctx.fillStyle = '#1B5E20';
        if (p.dir === DIR.UP) {
            this.ctx.fillRect(x+6, y-4, 4, 10);
        } else if (p.dir === DIR.DOWN) {
            this.ctx.fillRect(x+6, y+10, 4, 10);
        } else if (p.dir === DIR.LEFT) {
            this.ctx.fillRect(x-4, y+6, 10, 4);
        } else {
            this.ctx.fillRect(x+10, y+6, 10, 4);
        }
    }

    renderEnemy(e) {
        const x = Math.floor(e.x);
        const y = Math.floor(e.y);

        // 颜色根据类型
        let color = '#F44336'; // basic - 红
        let darkColor = '#B71C1C';
        let turretColor = '#D32F2F';
        if (e.type === 'fast') {
            color = '#FFEB3B'; // 黄
            darkColor = '#F9A825';
            turretColor = '#FFEE58';
        }
        if (e.type === 'armored') {
            color = '#2196F3'; // 蓝
            darkColor = '#1565C0';
            turretColor = '#42A5F5';
        }

        // 坦克主体
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x+2, y+2, 12, 12);

        // 履带
        this.ctx.fillStyle = darkColor;
        this.ctx.fillRect(x, y+2, 3, 12);
        this.ctx.fillRect(x+13, y+2, 3, 12);

        // 炮塔
        this.ctx.fillStyle = turretColor;
        this.ctx.beginPath();
        this.ctx.arc(x+8, y+8, 4, 0, Math.PI * 2);
        this.ctx.fill();

        // 炮管
        this.ctx.fillStyle = darkColor;
        if (e.dir === DIR.UP) {
            this.ctx.fillRect(x+6, y-4, 4, 10);
        } else if (e.dir === DIR.DOWN) {
            this.ctx.fillRect(x+6, y+10, 4, 10);
        } else if (e.dir === DIR.LEFT) {
            this.ctx.fillRect(x-4, y+6, 10, 4);
        } else {
            this.ctx.fillRect(x+10, y+6, 10, 4);
        }
    }

    renderBullet(b) {
        this.ctx.fillStyle = b.owner === 'player' ? '#FFEB3B' : '#FF5722';
        this.ctx.fillRect(b.x - 2, b.y - 2, 4, 4);
    }

    renderExplosion(exp) {
        const progress = exp.frame / exp.maxFrames;
        const radius = 4 + progress * 8;
        const alpha = 1 - progress;

        this.ctx.fillStyle = `rgba(255, ${Math.floor(100 * (1-progress))}, 0, ${alpha})`;
        this.ctx.beginPath();
        this.ctx.arc(exp.x, exp.y, radius, 0, Math.PI * 2);
        this.ctx.fill();
    }

    renderPause() {
        this.ctx.fillStyle = 'rgba(0,0,0,0.7)';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('PAUSED', CANVAS_WIDTH/2, CANVAS_HEIGHT/2);
    }

    renderStageComplete() {
        this.ctx.fillStyle = 'rgba(0,0,0,0.8)';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        this.ctx.fillStyle = '#4CAF50';
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('STAGE', CANVAS_WIDTH/2, CANVAS_HEIGHT/2 - 20);
        this.ctx.fillText('COMPLETE!', CANVAS_WIDTH/2, CANVAS_HEIGHT/2);

        if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillStyle = '#FFF';
            this.ctx.fillText('PRESS ENTER', CANVAS_WIDTH/2, CANVAS_HEIGHT/2 + 40);
        }
    }

    renderGameOver() {
        this.ctx.fillStyle = 'rgba(0,0,0,0.85)';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        this.ctx.fillStyle = '#F44336';
        this.ctx.font = '10px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('GAME OVER', CANVAS_WIDTH/2, CANVAS_HEIGHT/2 - 20);

        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.fillText(`SCORE ${this.score}`, CANVAS_WIDTH/2, CANVAS_HEIGHT/2 + 10);

        if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillText('PRESS ENTER', CANVAS_WIDTH/2, CANVAS_HEIGHT/2 + 40);
        }
    }
}
