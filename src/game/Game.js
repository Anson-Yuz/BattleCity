/**
 * Battle City (1985) - 精确复刻版
 * 基于原版NES游戏参数
 */

// ========== 原版常量 ==========
const TILE_SIZE = 16;           // 每格16像素
const GRID_WIDTH = 13;            // 13列
const GRID_HEIGHT = 15;          // 15行
const CANVAS_WIDTH = 256;        // 原版宽度
const CANVAS_HEIGHT = 240;       // 原版高度

// ========== 游戏状态 ==========
const STATE = {
    TITLE: 'title',              // 标题画面
    ROUND_START: 'round_start',  // ROUND X
    PLAYING: 'playing',          // 游戏中
    STAGE_CLEAR: 'stage_clear',  // STAGE CLEAR
    GAME_OVER: 'game_over'       // 游戏结束
};

// ========== 方向 ==========
const DIR = { UP: 0, RIGHT: 1, DOWN: 2, LEFT: 3 };
const DIR_DX = [0, 1, 0, -1];
const DIR_DY = [-1, 0, 1, 0];

export { TILE_SIZE, GRID_WIDTH, GRID_HEIGHT, CANVAS_WIDTH, CANVAS_HEIGHT, STATE, DIR, DIR_DX, DIR_DY };

// ========== 地图元素 ==========
const TILE = {
    EMPTY: 0,
    BRICK: 1,    // 砖墙 - 可破坏
    STEEL: 2,    // 钢铁 - 不可破坏
    WATER: 3,    // 水域 - 不可通过
    GRASS: 4,    // 草地 - 可通过但掩护
    BASE: 5      // 基地
};

// ========== 敌人类型 ==========
const ENEMY_TYPE = {
    BASIC: { color: '#D32F2F', speed: 1.5, health: 1, score: 100 },
    FAST: { color: '#FBC02D', speed: 3, health: 1, score: 200 },
    ARMORED: { color: '#1976D2', speed: 1, health: 2, score: 300 }
};

// ========== 敌人出生点 (原版3个固定位置) ==========
const SPAWN_POINTS = [
    { x: 0, y: 0 },
    { x: 6, y: 0 },
    { x: 12, y: 0 }
];

// ========== 玩家出生点 ==========
const PLAYER_SPAWN = { x: 6, y: 13 };

// ========== 基地位置 ==========
const BASE_POS = { x: 6, y: 14 };

// ========== 原版关卡布局 ==========
const LEVELS = [
    // 第1关 - 经典布局
    {
        map: [
            [2,2,2,2,2,2,2,2,2,2,2,2,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,1,1,0,0,0,1,1,0,0,2],
            [2,0,0,1,0,0,0,0,0,1,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,5,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,1,0,0,0,0,0,1,0,0,2],
            [2,0,0,1,1,0,0,0,1,1,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,2,2,2,2,2,2,2,2,2,2,2,2]
        ]
    },
    // 第2关 - 对称布局
    {
        map: [
            [2,2,2,2,2,2,2,2,2,2,2,2,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,1,1,0,0,0,0,0,1,1,0,2],
            [2,0,1,0,0,0,0,0,0,0,1,0,2],
            [2,0,0,0,0,1,1,1,0,0,0,0,2],
            [2,0,0,0,0,1,0,1,0,0,0,0,2],
            [2,0,0,0,0,1,5,1,0,0,0,0,2],
            [2,0,0,0,0,1,0,1,0,0,0,0,2],
            [2,0,0,0,0,1,1,1,0,0,0,0,2],
            [2,0,1,0,0,0,0,0,0,0,1,0,2],
            [2,0,1,1,0,0,0,0,0,1,1,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,2,2,2,2,2,2,2,2,2,2,2,2]
        ]
    },
    // 第3关 - 迷宫
    {
        map: [
            [2,2,2,2,2,2,2,2,2,2,2,2,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,1,1,1,0,1,1,1,1,1,0,2],
            [2,0,1,0,0,0,0,0,0,0,1,0,2],
            [2,0,1,0,0,0,0,0,0,0,1,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,5,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,1,0,0,0,0,0,0,0,1,0,2],
            [2,0,1,0,0,0,0,0,0,0,1,0,2],
            [2,0,1,1,1,0,1,1,1,1,1,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,0,0,0,0,0,0,0,0,0,0,0,2],
            [2,2,2,2,2,2,2,2,2,2,2,2,2]
        ]
    }
];

export { TILE, ENEMY_TYPE, SPAWN_POINTS, PLAYER_SPAWN, BASE_POS, LEVELS };

// ========== 游戏主类 ==========
export class Game {
    constructor(canvas, renderer, input, sound) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.renderer = renderer;
        this.input = input;
        this.sound = sound;

        // 游戏状态
        this.state = STATE.TITLE;
        this.round = 0;
        this.score = 0;
        this.hiScore = parseInt(localStorage.getItem('bc_hi') || '0');
        this.lives = 3;

        // 游戏对象
        this.player = null;
        this.enemies = [];
        this.bullets = [];
        this.explosions = [];
        this.map = null;
        this.brickStates = []; // 砖墙状态

        // 敌人管理
        this.enemiesSpawned = 0;
        this.enemiesDestroyed = 0;
        this.totalEnemies = 20;
        this.maxOnScreen = 4;
        this.spawnTimer = 0;
        this.spawnInterval = 60; // 原版约1秒

        // 基地
        this.baseAlive = true;

        // 暂停
        this.paused = false;

        // 帧计数
        this.frame = 0;

        // 绑定
        this.update = this.update.bind(this);
    }

    start() {
        this.ctx.imageSmoothingEnabled = false;
        this.setupInput();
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
            if (this.state === STATE.TITLE && (e.key === 'Enter' || e.key === ' ')) {
                this.startRound();
            }
            if (this.state === STATE.ROUND_START && (e.key === 'Enter' || e.key === ' ')) {
                this.beginPlay();
            }
            if ((this.state === STATE.GAME_OVER || this.state === STATE.STAGE_CLEAR) && (e.key === 'Enter' || e.key === ' ')) {
                this.nextRound();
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
        this.round++;
        this.state = STATE.ROUND_START;
        this.sound.playRound();
    }

    beginPlay() {
        this.state = STATE.PLAYING;
        this.initLevel();
    }

    nextRound() {
        if (this.state === STATE.GAME_OVER) {
            this.resetGame();
        } else if (this.state === STATE.STAGE_CLEAR) {
            if (this.round >= 3) {
                this.round = 0; // 通关后重置
            }
            this.startRound();
        }
    }

    initLevel() {
        // 加载地图
        const levelData = LEVELS[(this.round - 1) % LEVELS.length];
        this.map = levelData.map;

        // 初始化砖墙状态
        this.brickStates = [];
        for (let y = 0; y < GRID_HEIGHT; y++) {
            this.brickStates[y] = [];
            for (let x = 0; x < GRID_WIDTH; x++) {
                this.brickStates[y][x] = this.map[y][x] === TILE.BRICK ? 1 : 0;
            }
        }

        // 重置
        this.enemies = [];
        this.bullets = [];
        this.explosions = [];
        this.enemiesSpawned = 0;
        this.enemiesDestroyed = 0;
        this.spawnTimer = 0;
        this.baseAlive = true;

        // 创建玩家
        this.player = {
            x: PLAYER_SPAWN.x * TILE_SIZE,
            y: PLAYER_SPAWN.y * TILE_SIZE,
            dir: DIR.UP,
            alive: true,
            shootCooldown: 0
        };

        this.updateUI();
    }

    update(timestamp) {
        this.frame++;

        switch (this.state) {
            case STATE.TITLE:
                this.updateTitle();
                break;
            case STATE.ROUND_START:
                this.updateRoundStart();
                break;
            case STATE.PLAYING:
                if (!this.paused) this.updateGame();
                break;
        }

        this.render();
        requestAnimationFrame(this.update);
    }

    updateTitle() {
        // 等待输入
    }

    updateRoundStart() {
        // 显示ROUND X后自动开始
        if (this.frame % 60 === 0) {
            // 每秒检测一次
            this.beginPlay();
        }
    }

    updateGame() {
        this.updatePlayer();
        this.updateEnemies();
        this.updateBullets();
        this.spawnEnemies();
        this.updateExplosions();
        this.checkCollisions();
        this.checkWin();
        this.checkLose();
        this.updateUI();
    }

    updatePlayer() {
        if (!this.player || !this.player.alive) return;

        const p = this.player;
        const input = this.input.get();

        // 移动
        if (input.up || input.down || input.left || input.right) {
            let dir = p.dir;
            let dx = 0, dy = 0;

            if (input.up) { dy = -2; dir = DIR.UP; }
            if (input.down) { dy = 2; dir = DIR.DOWN; }
            if (input.left) { dx = -2; dir = DIR.LEFT; }
            if (input.right) { dx = 2; dir = DIR.RIGHT; }

            p.dir = dir;

            // 尝试移动
            const newX = p.x + dx;
            const newY = p.y + dy;

            if (!this.collidesWithMap(newX, newY, 14, 14)) {
                p.x = Math.max(TILE_SIZE, Math.min(newX, (GRID_WIDTH - 2) * TILE_SIZE));
                p.y = Math.max(TILE_SIZE, Math.min(newY, (GRID_HEIGHT - 2) * TILE_SIZE));
            }
        }

        // 射击
        if (p.shootCooldown > 0) p.shootCooldown--;
        if (input.shoot && p.shootCooldown === 0) {
            this.playerShoot();
            p.shootCooldown = 15; // 原版约0.25秒
        }
    }

    playerShoot() {
        if (!this.player) return;

        const p = this.player;
        const bx = p.x + 6 + DIR_DX[p.dir] * 12;
        const by = p.y + 6 + DIR_DY[p.dir] * 12;

        this.bullets.push({
            x: bx, y: by,
            dir: p.dir,
            owner: 'player',
            speed: 5
        });

        this.sound.playShoot();
    }

    updateEnemies() {
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const e = this.enemies[i];

            // AI移动
            e.moveTimer++;
            if (e.moveTimer > 10) {
                e.moveTimer = 0;
                if (Math.random() < 0.5) {
                    e.dir = Math.floor(Math.random() * 4);
                }
            }

            // 移动
            const speed = ENEMY_TYPE[e.type].speed;
            const newX = e.x + DIR_DX[e.dir] * speed;
            const newY = e.y + DIR_DY[e.dir] * speed;

            if (!this.collidesWithMap(newX, newY, 14, 14)) {
                e.x = newX;
                e.y = newY;
            } else {
                // 撞墙换方向
                e.dir = Math.floor(Math.random() * 4);
            }

            // 边界
            e.x = Math.max(TILE_SIZE, Math.min(e.x, (GRID_WIDTH - 2) * TILE_SIZE));
            e.y = Math.max(TILE_SIZE, Math.min(e.y, (GRID_HEIGHT - 2) * TILE_SIZE));

            // 射击
            e.shootTimer--;
            if (e.shootTimer <= 0 && Math.random() < 0.03) {
                this.enemyShoot(e);
                e.shootTimer = 60;
            }

            // 死亡检查
            if (!e.alive) {
                this.addExplosion(e.x + 8, e.y + 8);
                this.score += ENEMY_TYPE[e.type].score;
                this.enemies.splice(i, 1);
                this.enemiesDestroyed++;
                this.sound.playExplosion();
            }
        }
    }

    enemyShoot(e) {
        const bx = e.x + 6 + DIR_DX[e.dir] * 12;
        const by = e.y + 6 + DIR_DY[e.dir] * 12;

        this.bullets.push({
            x: bx, y: by,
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

            // 地图碰撞
            const tx = Math.floor(b.x / TILE_SIZE);
            const ty = Math.floor(b.y / TILE_SIZE);

            if (tx < 0 || tx >= GRID_WIDTH || ty < 0 || ty >= GRID_HEIGHT) {
                this.bullets.splice(i, 1);
                continue;
            }

            const tile = this.map[ty][tx];

            if (tile === TILE.BRICK) {
                // 破坏砖墙
                if (this.brickStates[ty][tx] > 0) {
                    this.brickStates[ty][tx]--;
                    if (this.brickStates[ty][tx] <= 0) {
                        this.map[ty][tx] = TILE.EMPTY;
                    }
                }
                this.addExplosion(b.x, b.y);
                this.bullets.splice(i, 1);
                this.sound.playHit();
                continue;
            }

            if (tile === TILE.STEEL || tile === TILE.WATER) {
                this.addExplosion(b.x, b.y);
                this.bullets.splice(i, 1);
                this.sound.playHit();
                continue;
            }

            if (tile === TILE.BASE && b.owner === 'enemy') {
                this.baseAlive = false;
                this.map[ty][tx] = TILE.EMPTY;
                this.addExplosion(b.x, b.y);
                this.bullets.splice(i, 1);
                this.sound.playExplosion();
                continue;
            }
        }
    }

    spawnEnemies() {
        if (this.enemiesSpawned >= this.totalEnemies) return;
        if (this.enemies.length >= this.maxOnScreen) return;

        this.spawnTimer++;
        if (this.spawnTimer >= this.spawnInterval) {
            this.spawnTimer = 0;

            // 找一个空闲的出生点
            const availableSpawns = SPAWN_POINTS.filter(sp => {
                const sx = sp.x * TILE_SIZE;
                const sy = sp.y * TILE_SIZE;
                // 检查是否被占用
                for (const e of this.enemies) {
                    if (Math.abs(e.x - sx) < TILE_SIZE && Math.abs(e.y - sy) < TILE_SIZE) {
                        return false;
                    }
                }
                return true;
            });

            if (availableSpawns.length > 0) {
                const sp = availableSpawns[0];
                const types = ['BASIC', 'FAST', 'ARMORED'];
                const type = types[Math.floor(Math.random() * types.length)];

                this.enemies.push({
                    x: sp.x * TILE_SIZE,
                    y: sp.y * TILE_SIZE,
                    dir: DIR.DOWN,
                    type: type,
                    alive: true,
                    moveTimer: 0,
                    shootTimer: 60
                });

                this.enemiesSpawned++;
            }
        }
    }

    collidesWithMap(x, y, w, h) {
        // 检查四个角
        const corners = [
            { x: x + 2, y: y + 2 },
            { x: x + w - 2, y: y + 2 },
            { x: x + 2, y: y + h - 2 },
            { x: x + w - 2, y: y + h - 2 }
        ];

        for (const c of corners) {
            const tx = Math.floor(c.x / TILE_SIZE);
            const ty = Math.floor(c.y / TILE_SIZE);

            if (tx < 0 || tx >= GRID_WIDTH || ty < 0 || ty >= GRID_HEIGHT) {
                return true;
            }

            const tile = this.map[ty][tx];
            if (tile === TILE.BRICK || tile === TILE.STEEL || tile === TILE.WATER) {
                return true;
            }
        }
        return false;
    }

    checkCollisions() {
        // 玩家子弹 vs 敌人
        for (let bi = this.bullets.length - 1; bi >= 0; bi--) {
            const b = this.bullets[bi];
            if (b.owner !== 'player') continue;

            for (const e of this.enemies) {
                if (!e.alive) continue;
                if (b.x > e.x && b.x < e.x + 16 && b.y > e.y && b.y < e.y + 16) {
                    // 命中
                    e.health = (e.health || ENEMY_TYPE[e.type].health) - 1;
                    if (e.health <= 0) {
                        e.alive = false;
                    }
                    this.bullets.splice(bi, 1);
                    break;
                }
            }
        }

        // 敌人子弹 vs 玩家
        if (this.player && this.player.alive) {
            for (let bi = this.bullets.length - 1; bi >= 0; bi--) {
                const b = this.bullets[bi];
                if (b.owner !== 'enemy') continue;

                if (b.x > this.player.x && b.x < this.player.x + 16 &&
                    b.y > this.player.y && b.y < this.player.y + 16) {
                    // 玩家被击中
                    this.playerHit();
                    this.bullets.splice(bi, 1);
                    break;
                }
            }
        }
    }

    playerHit() {
        if (!this.player) return;

        this.addExplosion(this.player.x + 8, this.player.y + 8);
        this.sound.playExplosion();
        this.lives--;

        if (this.lives <= 0) {
            this.player.alive = false;
            this.state = STATE.GAME_OVER;
            if (this.score > this.hiScore) {
                this.hiScore = this.score;
                localStorage.setItem('bc_hi', this.hiScore.toString());
            }
        } else {
            // 重生
            this.player.x = PLAYER_SPAWN.x * TILE_SIZE;
            this.player.y = PLAYER_SPAWN.y * TILE_SIZE;
            this.player.dir = DIR.UP;
            this.player.shootCooldown = 60;
        }
    }

    addExplosion(x, y) {
        this.explosions.push({ x, y, frame: 0 });
    }

    updateExplosions() {
        for (let i = this.explosions.length - 1; i >= 0; i--) {
            this.explosions[i].frame++;
            if (this.explosions[i].frame > 15) {
                this.explosions.splice(i, 1);
            }
        }
    }

    checkWin() {
        if (this.enemiesSpawned >= this.totalEnemies && this.enemies.length === 0) {
            this.state = STATE.STAGE_CLEAR;
            this.sound.playClear();
        }
    }

    checkLose() {
        if (!this.baseAlive) {
            this.state = STATE.GAME_OVER;
            if (this.score > this.hiScore) {
                this.hiScore = this.score;
                localStorage.setItem('bc_hi', this.hiScore.toString());
            }
        }
    }

    updateUI() {
        document.getElementById('scoreDisplay').innerHTML = `SCORE<br>${this.score}`;
        document.getElementById('hiScoreDisplay').innerHTML = `HI<br>${this.hiScore}`;
        document.getElementById('levelDisplay').textContent = `ROUND ${this.round}`;
        document.getElementById('livesDisplay').innerHTML = `LIVES<br>${this.lives}`;
    }

    render() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        switch (this.state) {
            case STATE.TITLE:
                this.renderTitle();
                break;
            case STATE.ROUND_START:
                this.renderRoundStart();
                break;
            case STATE.PLAYING:
                this.renderGame();
                if (this.paused) this.renderPause();
                break;
            case STATE.STAGE_CLEAR:
                this.renderClear();
                break;
            case STATE.GAME_OVER:
                this.renderGameOver();
                break;
        }
    }

    renderTitle() {
        // 标题画面
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        // 坦克图标
        this.ctx.fillStyle = '#4CAF50';
        this.ctx.fillRect(80, 60, 24, 24);
        this.ctx.fillStyle = '#F44336';
        this.ctx.fillRect(152, 60, 24, 24);

        // 标题
        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '16px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('BATTLE', 128, 120);
        this.ctx.fillText('CITY', 128, 145);

        // 版权
        this.ctx.fillStyle = '#888';
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.fillText('1985 NAMCO', 128, 220);

        // 闪烁提示
        if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillStyle = '#FFF';
            this.ctx.fillText('PRESS ENTER', 128, 180);
        }
    }

    renderRoundStart() {
        this.renderGame();

        // 半透明遮罩
        this.ctx.fillStyle = 'rgba(0,0,0,0.8)';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '14px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`ROUND ${this.round}`, 128, 110);

        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '10px "Press Start 2P", monospace';
        this.ctx.fillText('GET READY', 128, 140);
    }

    renderGame() {
        // 地图
        for (let y = 0; y < GRID_HEIGHT; y++) {
            for (let x = 0; x < GRID_WIDTH; x++) {
                const tile = this.map[y][x];
                const px = x * TILE_SIZE;
                const py = y * TILE_SIZE;

                if (tile === TILE.BRICK && this.brickStates[y][x] > 0) {
                    this.renderBrick(px, py);
                } else if (tile === TILE.STEEL) {
                    this.renderSteel(px, py);
                } else if (tile === TILE.WATER) {
                    this.renderWater(px, py);
                } else if (tile === TILE.GRASS) {
                    this.renderGrass(px, py);
                } else if (tile === TILE.BASE && this.baseAlive) {
                    this.renderBase(px, py);
                }
            }
        }

        // 敌人
        for (const e of this.enemies) {
            this.renderEnemy(e);
        }

        // 玩家
        if (this.player && this.player.alive) {
            this.renderPlayer();
        }

        // 子弹
        for (const b of this.bullets) {
            this.renderBullet(b);
        }

        // 爆炸
        for (const exp of this.explosions) {
            this.renderExplosion(exp);
        }
    }

    renderBrick(x, y) {
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
        this.ctx.fillStyle = '#A0522D';
        this.ctx.fillRect(x+1, y+1, 6, 6);
        this.ctx.fillRect(x+9, y+1, 6, 6);
        this.ctx.fillRect(x+1, y+9, 6, 6);
        this.ctx.fillRect(x+9, y+9, 6, 6);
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

    renderWater(x, y) {
        this.ctx.fillStyle = '#1E90FF';
        this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
        this.ctx.fillStyle = '#4169E1';
        const offset = Math.sin(this.frame * 0.1 + x * 0.1) * 2;
        this.ctx.fillRect(x+3, y+5+offset, 8, 2);
        this.ctx.fillRect(x+6, y+10+offset, 8, 2);
    }

    renderGrass(x, y) {
        this.ctx.fillStyle = '#228B22';
        this.ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);
        this.ctx.fillStyle = '#32CD32';
        this.ctx.fillRect(x+3, y+10, 2, 6);
        this.ctx.fillRect(x+7, y+8, 2, 8);
        this.ctx.fillRect(x+11, y+10, 2, 6);
    }

    renderBase(x, y) {
        // 基地
        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+2, y+2, 12, 12);
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(x+3, y+3, 10, 10);
        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+4, y+4, 8, 8);
        // 旗帜
        this.ctx.fillStyle = '#FFD700';
        this.ctx.fillRect(x+7, y-2, 2, 6);
        this.ctx.fillStyle = '#FF0000';
        this.ctx.fillRect(x+9, y-2, 5, 4);
    }

    renderPlayer() {
        const p = this.player;
        const x = Math.floor(p.x);
        const y = Math.floor(p.y);

        // 坦克主体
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
        const info = ENEMY_TYPE[e.type];

        // 坦克主体
        this.ctx.fillStyle = info.color;
        this.ctx.fillRect(x+2, y+2, 12, 12);

        // 履带
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(x, y+2, 3, 12);
        this.ctx.fillRect(x+13, y+2, 3, 12);

        // 炮塔
        this.ctx.fillStyle = info.color;
        this.ctx.beginPath();
        this.ctx.arc(x+8, y+8, 4, 0, Math.PI * 2);
        this.ctx.fill();

        // 炮管
        this.ctx.fillStyle = '#333';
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
        const t = exp.frame / 15;
        const radius = 4 + t * 8;
        const alpha = 1 - t;

        this.ctx.fillStyle = `rgba(255, ${Math.floor(100 * (1-t))}, 0, ${alpha})`;
        this.ctx.beginPath();
        this.ctx.arc(exp.x, exp.y, radius, 0, Math.PI * 2);
        this.ctx.fill();
    }

    renderPause() {
        this.ctx.fillStyle = 'rgba(0,0,0,0.7)';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '12px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('PAUSED', 128, 120);
    }

    renderClear() {
        this.ctx.fillStyle = 'rgba(0,0,0,0.85)';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        this.ctx.fillStyle = '#4CAF50';
        this.ctx.font = '12px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('STAGE CLEAR', 128, 100);
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '10px "Press Start 2P", monospace';
        this.ctx.fillText(`SCORE ${this.score}`, 128, 140);
        if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillText('PRESS ENTER', 128, 180);
        }
    }

    renderGameOver() {
        this.ctx.fillStyle = 'rgba(0,0,0,0.85)';
        this.ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        this.ctx.fillStyle = '#F44336';
        this.ctx.font = '14px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('GAME OVER', 128, 100);
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '10px "Press Start 2P", monospace';
        this.ctx.fillText(`SCORE ${this.score}`, 128, 140);
        if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillText('PRESS ENTER', 128, 180);
        }
    }
}
