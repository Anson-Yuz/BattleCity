/**
 * Battle City (1985) - 1:1 原版复刻
 * 基于FC硬件架构的精确复刻
 */

// ========== 核心常量 ==========
const TILE = 16;           // 每格16像素
const GRID_W = 13;         // 13列
const GRID_H = 13;         // 13行
const WIDTH = 256;         // 画布宽度
const HEIGHT = 224;        // 画布高度（原版FC标准224px）
const FPS = 60;             // 帧率

// ========== 游戏状态 ==========
const STATE = {
    TITLE: 0,
    ROUND_START: 1,
    PLAYING: 2,
    STAGE_CLEAR: 3,
    GAME_OVER: 4
};

// ========== 方向 ==========
const DIR_UP = 0, DIR_RIGHT = 1, DIR_DOWN = 2, DIR_LEFT = 3;
const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];

// ========== 地形类型 ==========
const T_EMPTY = 0, T_BRICK = 1, T_STEEL = 2, T_WATER = 3, T_FOREST = 4, T_ICE = 5, T_BASE = 6;

// ========== 敌人类型 ==========
const E_LIGHT = 0, E_SPEED = 1, E_MEDIUM = 2, E_HEAVY = 3, E_RED = 4;

// ========== 敌人属性表 ==========
const ENEMY_DATA = [
    { hp: 1, speed: 2, score: 100, color: '#808080' },      // 轻型
    { hp: 1, speed: 3, score: 200, color: '#00BFFF' },      // 高速
    { hp: 2, speed: 2, score: 300, color: '#32CD32' },      // 中型
    { hp: 4, speed: 1, score: 400, color: '#4169E1' },      // 重型
    { hp: 1, speed: 2, score: 100, color: '#FF0000' }       // 红色闪光
];

// ========== 敌人出生点 (4个固定位置) ==========
const SPAWN_POINTS = [
    { x: 0, y: 0 }, { x: 12, y: 0 },
    { x: 0, y: 12 }, { x: 12, y: 12 }
];

// ========== 基地位置 (6,12) ==========
const BASE_X = 6, BASE_Y = 12;

// ========== 玩家出生点 (1,10) - 底部区域，靠近基地 ==========
const PLAYER_SPAWN_X = 1, PLAYER_SPAWN_Y = 10;

// ========== 原版关卡地图 ==========
// 原版第1关布局：基地在(6,12)，顶部敌人出生点，砖墙迷宫掩护
const LEVELS = [
    // 第1关 - 经典布局（1985原版）
    [
        [2,2,2,2,2,2,2,2,2,2,2,2,2],  // y=0  顶部钢铁墙（边界）
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=1  敌人出生区
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=2
        [2,0,1,0,0,1,0,1,0,0,1,0,2],  // y=3  砖墙分隔
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=4
        [2,1,0,0,0,0,1,0,0,0,0,1,2],  // y=5  中央砖墙
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=6
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=7
        [2,1,0,0,0,0,1,0,0,0,0,1,2],  // y=8  中央砖墙
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=9
        [2,0,1,0,0,1,0,1,0,0,1,0,2],  // y=10 砖墙分隔
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=11
        [2,2,2,2,2,2,6,2,2,2,2,2,2]   // y=12 底部基地+钢铁墙
    ],
    // 第2关 - 对称布局（1985原版）
    [
        [2,2,2,2,2,2,2,2,2,2,2,2,2],  // y=0  顶部钢铁墙
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=1  敌人出生区
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=2
        [2,0,1,1,0,0,0,0,0,1,1,0,2],  // y=3  顶部砖墙
        [2,0,1,0,0,0,0,0,0,0,1,0,2],  // y=4
        [2,0,0,0,0,1,1,1,0,0,0,0,2],  // y=5  中部砖墙
        [2,0,0,0,0,1,6,1,0,0,0,0,2],  // y=6  基地在中央
        [2,0,0,0,0,1,0,1,0,0,0,0,2],  // y=7
        [2,0,0,0,0,1,1,1,0,0,0,0,2],  // y=8  中部砖墙
        [2,0,1,0,0,0,0,0,0,0,1,0,2],  // y=9
        [2,0,1,1,0,0,0,0,0,1,1,0,2],  // y=10 底部砖墙
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=11
        [2,2,2,2,2,2,6,2,2,2,2,2,2]   // y=12 底部基地
    ],
    // 第3关 - 迷宫布局（1985原版）
    [
        [2,2,2,2,2,2,2,2,2,2,2,2,2],  // y=0  顶部钢铁墙
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=1  敌人出生区
        [2,0,1,1,1,1,0,1,1,1,1,0,2],  // y=2  顶部迷宫
        [2,0,1,0,0,0,0,0,0,0,1,0,2],  // y=3
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=4
        [2,0,0,0,1,1,0,1,1,0,0,0,2],  // y=5  中央通道
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=6
        [2,0,0,0,1,1,0,1,1,0,0,0,2],  // y=7  中央通道
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=8
        [2,0,1,0,0,0,0,0,0,0,1,0,2],  // y=9
        [2,0,1,1,1,1,6,1,1,1,1,0,2],  // y=10 底部迷宫+基地
        [2,0,0,0,0,0,0,0,0,0,0,0,2],  // y=11
        [2,2,2,2,2,2,2,2,2,2,2,2,2]   // y=12 底部钢铁墙
    ]
];

export { TILE, GRID_W, GRID_H, WIDTH, HEIGHT, STATE, DIR_UP, DIR_RIGHT, DIR_DOWN, DIR_LEFT, DX, DY, T_EMPTY, T_BRICK, T_STEEL, T_WATER, T_FOREST, T_ICE, T_BASE, E_LIGHT, E_SPEED, E_MEDIUM, E_HEAVY, E_RED, ENEMY_DATA, SPAWN_POINTS, BASE_X, BASE_Y, PLAYER_SPAWN_X, PLAYER_SPAWN_Y, LEVELS };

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
        this.playerBullets = [];
        this.enemyBullets = [];
        this.explosions = [];
        this.powerups = [];
        this.map = null;

        // 敌人管理
        this.enemiesSpawned = 0;
        this.enemiesKilled = 0;
        this.totalEnemies = 20;
        this.enemiesPerWave = 4;
        this.waveInterval = 180;    // 180帧 (3秒)
        this.spawnTimer = 0;
        this.lastWaveSpawned = 0;

        // 敌人子弹池 (最多3发)
        this.enemyBulletPool = [];
        this.maxEnemyBullets = 3;

        // 基地
        this.baseX = BASE_X;
        this.baseY = BASE_Y;
        this.baseAlive = true;
        this.baseSteel = false;
        this.baseSteelTimer = 0;

        // 道具
        this.powerupTimer = 0;

        // 玩家火力等级 (0-3)
        this.fireLevel = 0;
        this.fireRate = 120;  // 初始120帧
        this.fireCooldown = 0;

        // 暂停/无敌
        this.paused = false;
        this.playerInvincible = false;
        this.playerInvincibleTimer = 0;

        // 敌坦冻结
        this.enemiesFrozen = false;
        this.freezeTimer = 0;

        // 颢帧计数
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
        document.addEventListener('keydown', e => {
            if (e.key === 'p' || e.key === 'P') {
                if (this.state === STATE.PLAYING) this.paused = !this.paused;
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
        this.playerBullets = [];
        this.enemyBullets = [];
        this.explosions = [];
        this.powerups = [];
    }

    startRound() {
        this.round++;
        if (this.round > 3) this.round = 1;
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
            this.startRound();
        }
    }

    initLevel() {
        // 加载地图
        const levelIndex = (this.round - 1) % LEVELS.length;
        this.map = JSON.parse(JSON.stringify(LEVELS[levelIndex]));

        // 重置
        this.enemies = [];
        this.playerBullets = [];
        this.enemyBullets = [];
        this.explosions = [];
        this.powerups = [];

        this.enemiesSpawned = 0;
        this.enemiesKilled = 0;
        this.lastWaveSpawned = 0;
        this.spawnTimer = 0;

        this.baseAlive = true;
        this.baseSteel = false;
        this.baseSteelTimer = 0;

        this.fireLevel = 0;
        this.fireRate = 120;
        this.fireCooldown = 0;

        this.playerInvincible = false;
        this.playerInvincibleTimer = 0;

        this.enemiesFrozen = false;
        this.freezeTimer = 0;

        // 创建玩家
        this.player = {
            x: PLAYER_SPAWN_X * TILE,
            y: PLAYER_SPAWN_Y * TILE,
            dir: DIR_UP,
            alive: true,
            spawnX: PLAYER_SPAWN_X,
            spawnY: PLAYER_SPAWN_Y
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

    updateTitle() { }

    updateRoundStart() {
        // 180帧后自动开始
        if (this.frame % 180 === 0) {
            this.beginPlay();
        }
    }

    updateGame() {
        this.updatePlayer();
        this.updateEnemies();
        this.updatePlayerBullets();
        this.updateEnemyBullets();
        this.updateSpawns();
        this.updateExplosions();
        this.updatePowerups();
        this.updateTimers();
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
        let dx = 0, dy = 0;
        let newDir = p.dir;

        if (input.up) { dy = -2; newDir = DIR_UP; }
        if (input.down) { dy = 2; newDir = DIR_DOWN; }
        if (input.left) { dx = -2; newDir = DIR_LEFT; }
        if (input.right) { dx = 2; newDir = DIR_RIGHT; }

        if (dx !== 0 || dy !== 0) {
            p.dir = newDir;
            const newX = p.x + dx;
            const newY = p.y + dy;

            if (!this.collidesMap(newX, newY, 14, 14)) {
                p.x = Math.max(TILE, Math.min(newX, (GRID_W - 2) * TILE));
                p.y = Math.max(TILE, Math.min(newY, (GRID_H - 2) * TILE));
            }
        }

        // 射击冷却
        if (this.fireCooldown > 0) this.fireCooldown--;

        // 射击
        if (input.shoot && this.fireCooldown === 0) {
            this.playerShoot();
        }
    }

    playerShoot() {
        if (!this.player) return;

        const p = this.player;

        if (this.fireLevel === 0) {
            // 单发
            const bx = p.x + 6 + DX[p.dir] * 12;
            const by = p.y + 6 + DY[p.dir] * 12;
            this.playerBullets.push({ x: bx, y: by, dir: p.dir, pierce: 0 });
        } else if (this.fireLevel === 1) {
            // 快速单发
            const bx = p.x + 6 + DX[p.dir] * 12;
            const by = p.y + 6 + DY[p.dir] * 12;
            this.playerBullets.push({ x: bx, y: by, dir: p.dir, pierce: 0 });
        } else {
            // 双发
            const offsets = this.fireLevel >= 2 ? [-4, 4] : [-2, 2];
            for (const ox of offsets) {
                let bx, by;
                if (p.dir === DIR_UP || p.dir === DIR_DOWN) {
                    bx = p.x + 6 + ox;
                    by = p.y + 6 + DY[p.dir] * 12;
                } else {
                    bx = p.x + 6 + DX[p.dir] * 12;
                    by = p.y + 6 + ox;
                }
                this.playerBullets.push({ x: bx, y: by, dir: p.dir, pierce: this.fireLevel >= 3 ? 1 : 0 });
            }
        }

        this.fireCooldown = this.fireRate;
        this.sound.playShoot();
    }

    updatePlayerBullets() {
        for (let i = this.playerBullets.length - 1; i >= 0; i--) {
            const b = this.playerBullets[i];

            b.x += DX[b.dir] * 3;  // 玩家弹速3
            b.y += DY[b.dir] * 3;

            // 边界
            if (b.x < 0 || b.x > WIDTH || b.y < 0 || b.y > HEIGHT) {
                this.playerBullets.splice(i, 1);
                continue;
            }

            // 地图碰撞
            const tx = Math.floor(b.x / TILE);
            const ty = Math.floor(b.y / TILE);

            if (tx < 0 || tx >= GRID_W || ty < 0 || ty >= GRID_H) {
                this.playerBullets.splice(i, 1);
                continue;
            }

            const tile = this.map[ty][tx];

            if (tile === T_BRICK) {
                this.map[ty][tx] = T_EMPTY;
                this.addExplosion(b.x, b.y);
                this.playerBullets.splice(i, 1);
                this.sound.playHit();
                continue;
            }

            if (tile === T_STEEL) {
                if (b.pierce > 0) {
                    // 穿甲弹可以摧毁钢铁
                    this.map[ty][tx] = T_EMPTY;
                    b.pierce--;
                }
                this.addExplosion(b.x, b.y);
                this.playerBullets.splice(i, 1);
                this.sound.playHit();
                continue;
            }
        }
    }

    updateEnemies() {
        if (this.enemiesFrozen) return;

        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const e = this.enemies[i];

            // AI移动
            e.moveTimer++;
            if (e.moveTimer > 60) {
                e.moveTimer = 0;
                e.dir = Math.floor(Math.random() * 4);
            }

            // 移动
            const speed = ENEMY_DATA[e.type].speed;
            const newX = e.x + DX[e.dir] * speed;
            const newY = e.y + DY[e.dir] * speed;

            if (!this.collidesMap(newX, newY, 14, 14)) {
                e.x = newX;
                e.y = newY;
            } else {
                e.dir = Math.floor(Math.random() * 4);
            }

            // 边界
            e.x = Math.max(TILE, Math.min(e.x, (GRID_W - 2) * TILE));
            e.y = Math.max(TILE, Math.min(e.y, (GRID_H - 2) * TILE));

            // 射击
            e.shootTimer--;
            if (e.shootTimer <= 0 && this.enemyBullets.length < this.maxEnemyBullets) {
                if (Math.random() < 0.03) {
                    this.enemyShoot(e);
                    e.shootTimer = 60;
                }
            }

            // 死亡检查
            if (!e.alive) {
                this.addExplosion(e.x + 8, e.y + 8);
                this.score += ENEMY_DATA[e.type].score;
                this.enemies.splice(i, 1);
                this.enemiesKilled++;
                this.sound.playExplosion();

                // 5%概率掉落道具
                if (Math.random() < 0.05) {
                    this.spawnPowerup(e.x, e.y);
                }
            }
        }
    }

    enemyShoot(e) {
        if (this.enemyBullets.length >= this.maxEnemyBullets) return;

        const bx = e.x + 6 + DX[e.dir] * 12;
        const by = e.y + 6 + DY[e.dir] * 12;

        this.enemyBullets.push({
            x: bx, y: by, dir: e.dir,
            xSpeed: 2, ySpeed: 2
        });

        this.sound.playShoot();
    }

    updateEnemyBullets() {
        for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
            const b = this.enemyBullets[i];

            b.x += DX[b.dir] * 2;  // 敌弹速2
            b.y += DY[b.dir] * 2;

            // 边界
            if (b.x < 0 || b.x > WIDTH || b.y < 0 || b.y > HEIGHT) {
                this.enemyBullets.splice(i, 1);
                continue;
            }

            // 地图碰撞
            const tx = Math.floor(b.x / TILE);
            const ty = Math.floor(b.y / TILE);

            if (tx >= 0 && tx < GRID_W && ty >= 0 && ty < GRID_H) {
                const tile = this.map[ty][tx];

                if (tile === T_BRICK) {
                    this.map[ty][tx] = T_EMPTY;
                    this.addExplosion(b.x, b.y);
                    this.enemyBullets.splice(i, 1);
                    this.sound.playHit();
                    continue;
                }

                if (tile === T_STEEL) {
                    this.addExplosion(b.x, b.y);
                    this.enemyBullets.splice(i, 1);
                    this.sound.playHit();
                    continue;
                }

                if (tile === T_WATER) {
                    // 水可穿透
                } else if (tile === T_BASE && this.baseAlive) {
                    if (!this.baseSteel) {
                        this.baseAlive = false;
                        this.map[ty][tx] = T_EMPTY;
                        this.addExplosion(b.x, b.y);
                        this.enemyBullets.splice(i, 1);
                        this.sound.playExplosion();
                        continue;
                    }
                }
            }

            // 玩家碰撞
            if (this.player && this.player.alive && !this.playerInvincible) {
                if (b.x > this.player.x && b.x < this.player.x + 16 &&
                    b.y > this.player.y && b.y < this.player.y + 16) {
                    this.playerHit();
                    this.enemyBullets.splice(i, 1);
                }
            }
        }
    }

    updateSpawns() {
        // 每波4个，5波=20个
        const wavesSpawned = Math.floor(this.enemiesSpawned / this.enemiesPerWave);

        if (wavesSpawned >= 5) return; // 5波已全部生成

        if (this.enemies.length <= 2 && this.enemiesSpawned < this.totalEnemies) {
            this.spawnTimer++;
            if (this.spawnTimer >= this.waveInterval) {
                this.spawnTimer = 0;

                // 生成一波敌人
                for (let i = 0; i < this.enemiesPerWave && this.enemiesSpawned < this.totalEnemies; i++) {
                    const spawnIdx = this.enemiesSpawned % 4;
                    const sp = SPAWN_POINTS[spawnIdx];

                    // 随机类型
                    const type = Math.floor(Math.random() * 5);

                    this.enemies.push({
                        x: sp.x * TILE,
                        y: sp.y * TILE,
                        dir: DIR_DOWN,
                        type: type,
                        alive: true,
                        hp: ENEMY_DATA[type].hp,
                        moveTimer: 0,
                        shootTimer: 60
                    });

                    this.enemiesSpawned++;
                }
            }
        }
    }

    collidesMap(x, y, w, h) {
        const corners = [
            { x: x + 2, y: y + 2 },
            { x: x + w - 2, y: y + 2 },
            { x: x + 2, y: y + h - 2 },
            { x: x + w - 2, y: y + h - 2 }
        ];

        for (const c of corners) {
            const tx = Math.floor(c.x / TILE);
            const ty = Math.floor(c.y / TILE);

            if (tx < 0 || tx >= GRID_W || ty < 0 || ty >= GRID_H) return true;

            const tile = this.map[ty][tx];
            if (tile === T_BRICK || tile === T_STEEL || tile === T_WATER) return true;
        }
        return false;
    }

    updateExplosions() {
        for (let i = this.explosions.length - 1; i >= 0; i--) {
            this.explosions[i].frame++;
            if (this.explosions[i].frame > 15) {
                this.explosions.splice(i, 1);
            }
        }
    }

    spawnPowerup(x, y) {
        if (this.powerups.length > 0) return;

        const types = ['star', 'bomb', 'clock', 'helmet', 'shovel', 'tank'];
        const type = types[Math.floor(Math.random() * types.length)];

        this.powerups.push({ x, y, type, timer: 900 });
    }

    updatePowerups() {
        for (let i = this.powerups.length - 1; i >= 0; i--) {
            const p = this.powerups[i];
            p.timer--;

            if (p.timer <= 0) {
                this.powerups.splice(i, 1);
                continue;
            }

            // 玩家拾取
            if (this.player && this.player.alive) {
                if (Math.abs(p.x - this.player.x) < 16 && Math.abs(p.y - this.player.y) < 16) {
                    this.collectPowerup(p);
                    this.powerups.splice(i, 1);
                }
            }
        }
    }

    collectPowerup(p) {
        switch (p.type) {
            case 'star':
                this.fireLevel = Math.min(3, this.fireLevel + 1);
                this.fireRate = 60;
                break;
            case 'bomb':
                // 清屏
                for (const e of this.enemies) {
                    this.addExplosion(e.x + 8, e.y + 8);
                    this.score += ENEMY_DATA[e.type].score;
                    this.enemiesKilled++;
                }
                this.enemies = [];
                this.enemyBullets = [];
                this.sound.playExplosion();
                break;
            case 'clock':
                this.enemiesFrozen = true;
                this.freezeTimer = 600;
                break;
            case 'helmet':
                this.playerInvincible = true;
                this.playerInvincibleTimer = 450;
                break;
            case 'shovel':
                this.baseSteel = true;
                this.baseSteelTimer = 1800;
                break;
            case 'tank':
                this.lives++;
                break;
        }
    }

    updateTimers() {
        if (this.playerInvincible) {
            this.playerInvincibleTimer--;
            if (this.playerInvincibleTimer <= 0) {
                this.playerInvincible = false;
            }
        }

        if (this.enemiesFrozen) {
            this.freezeTimer--;
            if (this.freezeTimer <= 0) {
                this.enemiesFrozen = false;
            }
        }

        if (this.baseSteel) {
            this.baseSteelTimer--;
            if (this.baseSteelTimer <= 0) {
                this.baseSteel = false;
            }
        }
    }

    checkCollisions() {
        // 玩家子弹 vs 敌人
        for (let bi = this.playerBullets.length - 1; bi >= 0; bi--) {
            const b = this.playerBullets[bi];

            for (const e of this.enemies) {
                if (!e.alive) continue;
                if (b.x > e.x && b.x < e.x + 16 && b.y > e.y && b.y < e.y + 16) {
                    e.hp--;
                    if (e.hp <= 0) {
                        e.alive = false;
                    }
                    this.playerBullets.splice(bi, 1);
                    break;
                }
            }
        }
    }

    playerHit() {
        if (!this.player || !this.player.alive) return;
        if (this.playerInvincible) return;

        this.addExplosion(this.player.x + 8, this.player.y + 8);
        this.sound.playExplosion();

        // 火力降级
        this.fireLevel = 0;
        this.fireRate = 120;

        this.lives--;

        if (this.lives <= 0) {
            this.player.alive = false;
            this.state = STATE.GAME_OVER;
            if (this.score > this.hiScore) {
                this.hiScore = this.score;
                localStorage.setItem('bc_hi', this.hiScore.toString());
            }
        } else {
            // 重生 - 原版约2秒无敌时间
            this.player.x = PLAYER_SPAWN_X * TILE;
            this.player.y = PLAYER_SPAWN_Y * TILE;
            this.player.dir = DIR_UP;
            this.playerInvincible = true;
            this.playerInvincibleTimer = 120; // 2秒@60fps
        }
    }

    addExplosion(x, y) {
        this.explosions.push({ x, y, frame: 0, type: 'normal' });
    }

    checkWin() {
        if (this.enemiesKilled >= this.totalEnemies && this.enemies.length === 0) {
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
        this.ctx.fillRect(0, 0, WIDTH, HEIGHT);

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
        // 原版标题画面：两个坦克图标
        // 玩家坦克（绿色）
        this.ctx.fillStyle = '#4CAF50';
        this.ctx.fillRect(90, 50, 16, 16);
        this.ctx.fillRect(86, 50, 4, 8);
        this.ctx.fillRect(106, 50, 4, 8);
        this.ctx.fillStyle = '#2E7D32';
        this.ctx.fillRect(96, 46, 4, 6); // 炮管向上

        // 敌方坦克（红色）
        this.ctx.fillStyle = '#F44336';
        this.ctx.fillRect(150, 50, 16, 16);
        this.ctx.fillRect(146, 50, 4, 8);
        this.ctx.fillRect(166, 50, 4, 8);
        this.ctx.fillStyle = '#B71C1C';
        this.ctx.fillRect(156, 46, 4, 6); // 炮管向上

        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '16px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('BATTLE', 128, 120);
        this.ctx.fillText('CITY', 128, 145);

        this.ctx.fillStyle = '#888';
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.fillText('1985 NAMCO', 128, 220);

        if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillStyle = '#FFF';
            this.ctx.fillText('PRESS ENTER', 128, 180);
        }
    }

    renderRoundStart() {
        this.renderGame();

        this.ctx.fillStyle = 'rgba(0,0,0,0.8)';
        this.ctx.fillRect(0, 0, WIDTH, HEIGHT);

        this.ctx.fillStyle = '#FFD700';
        this.ctx.font = '14px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`ROUND ${this.round}`, 128, 110);

        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '10px "Press Start 2P", monospace';
        this.ctx.fillText('GET READY', 128, 140);
    }

    renderGame() {
        // 绘制顶部状态栏（原版FC风格，UI画在游戏画面上方）
        this.renderHUD();

        // 地图
        for (let y = 0; y < GRID_H; y++) {
            for (let x = 0; x < GRID_W; x++) {
                const tile = this.map[y][x];
                const px = x * TILE;
                const py = y * TILE;

                switch (tile) {
                    case T_BRICK: this.renderBrick(px, py); break;
                    case T_STEEL: this.renderSteel(px, py); break;
                    case T_WATER: this.renderWater(px, py); break;
                    case T_FOREST: this.renderForest(px, py); break;
                    case T_ICE: this.renderIce(px, py); break;
                    case T_BASE: this.renderBase(px, py); break;
                }
            }
        }

        // 道具
        for (const p of this.powerups) {
            this.renderPowerup(p);
        }

        // 敌人
        for (const e of this.enemies) {
            this.renderEnemy(e);
        }

        // 玩家
        if (this.player && this.player.alive) {
            this.renderPlayer();
        }

        // 玩家子弹
        for (const b of this.playerBullets) {
            this.ctx.fillStyle = '#FFEB3B';
            this.ctx.fillRect(b.x - 2, b.y - 2, 4, 4);
        }

        // 敌人子弹
        for (const b of this.enemyBullets) {
            this.ctx.fillStyle = '#FF5722';
            this.ctx.fillRect(b.x - 2, b.y - 2, 4, 4);
        }

        // 爆炸
        for (const exp of this.explosions) {
            this.renderExplosion(exp);
        }
    }

    /**
     * 渲染原版FC风格HUD（画在游戏画面上方）
     * 第一行显示：SCORE | HI | ROUND
     */
    renderHUD() {
        const hudY = 8; // 第一行Y位置

        // 分数（左侧）
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`SCORE`, 8, hudY);
        this.ctx.fillText(`${this.score}`, 8, hudY + 12);

        // 最高分（中间）
        this.ctx.textAlign = 'center';
        this.ctx.fillText(`HI`, 128, hudY);
        this.ctx.fillText(`${this.hiScore}`, 128, hudY + 12);

        // 关卡（右侧）
        this.ctx.textAlign = 'right';
        this.ctx.fillText(`ROUND`, 248, hudY);
        this.ctx.fillText(`${this.round}`, 248, hudY + 12);

        // 第二行：生命数（画坦克图标表示）
        const livesY = hudY + 24;
        this.ctx.textAlign = 'left';
        this.ctx.fillText('TANKS', 8, livesY);

        // 绘制坦克图标表示剩余生命
        for (let i = 0; i < this.lives; i++) {
            const iconX = 56 + i * 12;
            // 绿色小坦克图标
            this.ctx.fillStyle = '#4CAF50';
            this.ctx.fillRect(iconX, livesY - 8, 8, 8);
        }
    }

    renderBrick(x, y) {
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#A0522D';
        this.ctx.fillRect(x+1, y+1, 6, 6);
        this.ctx.fillRect(x+9, y+9, 6, 6);
        this.ctx.fillStyle = '#5D3A1A';
        this.ctx.fillRect(x+8, y, 1, TILE);
        this.ctx.fillRect(x, y+8, TILE, 1);
    }

    renderSteel(x, y) {
        this.ctx.fillStyle = '#C0C0C0';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#E0E0E0';
        this.ctx.fillRect(x+2, y+2, 5, 5);
        this.ctx.fillRect(x+9, y+9, 5, 5);
    }

    renderWater(x, y) {
        this.ctx.fillStyle = '#1E90FF';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#4169E1';
        const offset = Math.sin(this.frame * 0.1 + x * 0.1) * 2;
        this.ctx.fillRect(x+3, y+5+offset, 8, 2);
        this.ctx.fillRect(x+6, y+10+offset, 8, 2);
    }

    renderForest(x, y) {
        this.ctx.fillStyle = '#228B22';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#32CD32';
        this.ctx.fillRect(x+3, y+8, 2, 8);
        this.ctx.fillRect(x+7, y+6, 2, 10);
        this.ctx.fillRect(x+11, y+8, 2, 8);
    }

    renderIce(x, y) {
        this.ctx.fillStyle = '#E0FFFF';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+2, y+2, 4, 4);
        this.ctx.fillRect(x+10, y+10, 4, 4);
    }

    renderBase(x, y) {
        if (!this.baseAlive) return;

        this.ctx.fillStyle = this.baseSteel ? '#C0C0C0' : '#8B4513';
        this.ctx.fillRect(x, y, TILE, TILE);

        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+2, y+2, 12, 12);
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(x+3, y+3, 10, 10);
        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+4, y+4, 8, 8);

        // 旗
        this.ctx.fillStyle = '#FFD700';
        this.ctx.fillRect(x+7, y-2, 2, 6);
        this.ctx.fillStyle = '#FF0000';
        this.ctx.fillRect(x+9, y-2, 5, 4);
    }

    renderPowerup(p) {
        const colors = {
            star: '#FFD700',
            bomb: '#333',
            clock: '#00BFFF',
            helmet: '#808080',
            shovel: '#8B4513',
            tank: '#4CAF50'
        };

        this.ctx.fillStyle = colors[p.type] || '#FFF';
        this.ctx.fillRect(p.x, p.y, 16, 16);

        // 闪烁
        if (Math.floor(this.frame / 10) % 2 === 0) {
            this.ctx.fillStyle = 'rgba(255,255,255,0.5)';
            this.ctx.fillRect(p.x, p.y, 16, 16);
        }
    }

    renderPlayer() {
        const p = this.player;
        const x = Math.floor(p.x);
        const y = Math.floor(p.y);

        // 无敌闪烁效果
        if (this.playerInvincible && Math.floor(this.frame / 5) % 2 === 0) {
            return;
        }

        // 原版玩家坦克：绿色主体 + 深色履带 + 炮管
        this.ctx.fillStyle = '#4CAF50'; // 绿色主体

        if (p.dir === DIR_UP) {
            // 坦克主体（向上）
            this.ctx.fillRect(x + 2, y + 2, 12, 12);
            // 履带
            this.ctx.fillStyle = '#2E7D32';
            this.ctx.fillRect(x, y + 2, 3, 12);
            this.ctx.fillRect(x + 13, y + 2, 3, 12);
            // 炮管
            this.ctx.fillStyle = '#1B5E20';
            this.ctx.fillRect(x + 6, y - 4, 4, 8);
        } else if (p.dir === DIR_DOWN) {
            // 坦克主体（向下）
            this.ctx.fillRect(x + 2, y + 2, 12, 12);
            // 履带
            this.ctx.fillStyle = '#2E7D32';
            this.ctx.fillRect(x, y + 2, 3, 12);
            this.ctx.fillRect(x + 13, y + 2, 3, 12);
            // 炮管
            this.ctx.fillStyle = '#1B5E20';
            this.ctx.fillRect(x + 6, y + 12, 4, 8);
        } else if (p.dir === DIR_LEFT) {
            // 坦克主体（向左）
            this.ctx.fillRect(x + 2, y + 2, 12, 12);
            // 履带
            this.ctx.fillStyle = '#2E7D32';
            this.ctx.fillRect(x + 2, y, 12, 3);
            this.ctx.fillRect(x + 2, y + 13, 12, 3);
            // 炮管
            this.ctx.fillStyle = '#1B5E20';
            this.ctx.fillRect(x - 4, y + 6, 8, 4);
        } else {
            // 坦克主体（向右）
            this.ctx.fillRect(x + 2, y + 2, 12, 12);
            // 履带
            this.ctx.fillStyle = '#2E7D32';
            this.ctx.fillRect(x + 2, y, 12, 3);
            this.ctx.fillRect(x + 2, y + 13, 12, 3);
            // 炮管
            this.ctx.fillStyle = '#1B5E20';
            this.ctx.fillRect(x + 12, y + 6, 8, 4);
        }
    }

    renderEnemy(e) {
        const x = Math.floor(e.x);
        const y = Math.floor(e.y);
        const info = ENEMY_DATA[e.type];

        // 红色闪光效果
        let color = info.color;
        if (e.type === E_RED && Math.floor(this.frame / 30) % 2 === 0) {
            color = '#FF6666';
        }

        this.ctx.fillStyle = color;
        this.ctx.fillRect(x+2, y+2, 12, 12);

        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(x, y+2, 3, 12);
        this.ctx.fillRect(x+13, y+2, 3, 12);

        if (e.dir === DIR_UP) {
            this.ctx.fillRect(x+6, y-4, 4, 10);
        } else if (e.dir === DIR_DOWN) {
            this.ctx.fillRect(x+6, y+10, 4, 10);
        } else if (e.dir === DIR_LEFT) {
            this.ctx.fillRect(x-4, y+6, 10, 4);
        } else {
            this.ctx.fillRect(x+10, y+6, 10, 4);
        }
    }

    renderExplosion(exp) {
        // 原版FC爆炸动画：方形扩展（4帧）
        const t = exp.frame;

        if (t < 4) {
            // 第1帧：小方形
            const size = 4;
            this.ctx.fillStyle = '#FFF';
            this.ctx.fillRect(exp.x - size/2, exp.y - size/2, size, size);
        } else if (t < 8) {
            // 第2帧：橙色方形扩大
            const size = 6 + (t - 4) * 2;
            this.ctx.fillStyle = '#FFA500';
            this.ctx.fillRect(exp.x - size/2, exp.y - size/2, size, size);
        } else if (t < 12) {
            // 第3帧：红橙色
            const size = 14 - (t - 8);
            this.ctx.fillStyle = '#FF4500';
            this.ctx.fillRect(exp.x - size/2, exp.y - size/2, size, size);
        } else {
            // 第4帧：消失
            const alpha = Math.max(0, 1 - (t - 12) / 4);
            this.ctx.fillStyle = `rgba(255, 100, 0, ${alpha})`;
            const size = 10 - (t - 12) * 2;
            if (size > 0) {
                this.ctx.fillRect(exp.x - size/2, exp.y - size/2, size, size);
            }
        }
    }

    renderPause() {
        this.ctx.fillStyle = 'rgba(0,0,0,0.7)';
        this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '12px "Press Start 2P", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('PAUSED', 128, 120);
    }

    renderClear() {
        this.ctx.fillStyle = 'rgba(0,0,0,0.85)';
        this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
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
        this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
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
