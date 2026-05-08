/**
 * Battle City (1985) - 1:1 原版复刻
 * 基于FC硬件架构的精确复刻
 */

// ========== 核心常量 ==========
const TILE = 16;           // 每格16像素
const GRID_W = 13;         // 13列
const GRID_H = 13;         // 13行
const WIDTH = 256;         // 画布宽度
const HEIGHT = 240;        // 画布高度（原版FC标准240px）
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

// ========== 敌人属性表（原版FC数据） ==========
const ENEMY_DATA = [
    { hp: 1, speed: 0.8, score: 100, color: '#808080' },   // E_LIGHT 原版FC速度1.0
    { hp: 1, speed: 1.2, score: 200, color: '#00BFFF' },   // E_SPEED 原版FC速度1.5
    { hp: 2, speed: 0.8, score: 300, color: '#32CD32' },   // E_MEDIUM 原版FC速度1.0
    { hp: 3, speed: 0.5, score: 400, color: '#4169E1' },   // E_HEAVY 原版FC速度0.5
    { hp: 1, speed: 0.8, score: 100, color: '#FF0000' }    // E_RED 原版FC速度1.0
];

// ========== 敌人固定出生配比（原版FC前三关） ==========
const ENEMY_SPAWN_RATIO = [
    { light: 18, speed: 2, medium: 0, heavy: 0, total: 20, perWave: 4 },   // 第1关: 20个, 5波
    { light: 21, speed: 6, medium: 3, heavy: 0, total: 30, perWave: 6 },   // 第2关: 30个, 5波
    { light: 20, speed: 12, medium: 6, heavy: 2, total: 40, perWave: 5 }   // 第3关: 40个, 8波
];

// ========== 敌人出生点 (4个固定位置) ==========
const SPAWN_POINTS = [
    { x: 0, y: 0 }, { x: 12, y: 0 },
    { x: 0, y: 12 }, { x: 12, y: 12 }
];

// ========== 基地位置 (6,12) ==========
const BASE_X = 6, BASE_Y = 12;

// ========== 玩家出生点 (1,12) - 底部中央（原版FC精确位置） ==========
const PLAYER_SPAWN_X = 1, PLAYER_SPAWN_Y = 12;

// ========== 原版关卡地图 (FC Battle City 1985 Namco) ==========
const LEVELS = [
    // 第1关 - 经典布局
    // 特点: 顶部横墙、两侧竖墙、中央通道、基地底部(6,12)、3x3砖墙保护
    [
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=0
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=1
        [0,0,1,1,1,1,1,1,1,1,1,0,0],  // y=2  顶部横墙 x=2-10
        [0,0,1,0,0,0,0,1,0,0,0,0,0],  // y=3  左竖墙x=2 右竖墙x=9
        [0,0,1,0,0,0,0,1,0,0,0,0,0],  // y=4  同y=3
        [0,0,0,0,0,0,0,0,0,1,1,1,0],  // y=5  右侧小墙 x=9-11
        [0,0,1,1,1,0,0,0,0,0,0,0,0],  // y=6  左中横墙 x=2-4
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=7  中央通道
        [0,0,1,1,1,0,0,0,0,0,0,0,0],  // y=8  左下横墙 x=2-4
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=9
        [0,0,0,0,0,1,1,1,0,0,0,0,0],  // y=10 3x3顶部 x=5,6,7
        [0,0,0,0,0,1,0,1,0,0,0,0,0],  // y=11 3x3左右侧 (基地在y=12)
        [0,0,0,0,0,1,6,1,0,0,0,0,0]   // y=12 基地(6,12) 3x3左右侧
    ],
    // 第2关 - 对称布局
    // 特点: 中央基地(6,6)、对称菱形砖墙、四周环绕
    [
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=0
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=1
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=2
        [0,0,1,1,0,0,0,0,0,1,1,0,0],  // y=3  顶部 x=2-3, x=9-10
        [0,0,1,0,0,0,0,0,0,0,1,0,0],  // y=4  x=2, x=10
        [0,0,0,0,0,1,1,1,0,0,0,0,0],  // y=5  中部 x=5-7
        [0,0,0,0,0,1,6,1,0,0,0,0,0],  // y=6  基地(6,6)
        [0,0,0,0,0,1,0,1,0,0,0,0,0],  // y=7
        [0,0,0,0,0,1,1,1,0,0,0,0,0],  // y=8  中部 x=5-7
        [0,0,1,0,0,0,0,0,0,0,1,0,0],  // y=9  x=2, x=10
        [0,0,1,1,0,0,0,0,0,1,1,0,0],  // y=10 底部 x=2-3, x=9-10
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=11
        [0,0,0,0,0,0,0,0,0,0,0,0,0]   // y=12
    ],
    // 第3关 - 迷宫布局
    // 特点: 密集砖墙迷宫、多层结构、底部基地(6,10)
    [
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=0
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=1
        [0,0,1,1,1,1,0,1,1,1,1,0,0],  // y=2  顶部迷宫 x=2-5, x=7-10
        [0,0,1,0,0,0,0,0,0,0,1,0,0],  // y=3  x=2, x=10
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=4
        [0,0,0,0,1,1,0,1,1,0,0,0,0],  // y=5  中央 x=4-5, x=7-8
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=6
        [0,0,0,0,1,1,0,1,1,0,0,0,0],  // y=7  中央 x=4-5, x=7-8
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=8
        [0,0,1,0,0,0,0,0,0,0,1,0,0],  // y=9  x=2, x=10
        [0,0,1,1,1,1,6,1,1,1,1,0,0],  // y=10 底部迷宫+基地(6,10)
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=11
        [0,0,0,0,0,0,0,0,0,0,0,0,0]   // y=12
    ]
];

export { TILE, GRID_W, GRID_H, WIDTH, HEIGHT, STATE, DIR_UP, DIR_RIGHT, DIR_DOWN, DIR_LEFT, DX, DY, T_EMPTY, T_BRICK, T_STEEL, T_WATER, T_FOREST, T_ICE, T_BASE, E_LIGHT, E_SPEED, E_MEDIUM, E_HEAVY, E_RED, ENEMY_DATA, SPAWN_POINTS, BASE_X, BASE_Y, PLAYER_SPAWN_X, PLAYER_SPAWN_Y, LEVELS };

export class Game {
    constructor(canvas, renderer, input, sound) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.renderer = renderer;
        this.spriteManager = renderer.spriteManager;
        this.input = input;
        this.sound = sound;

        // 游戏状态
        this.state = STATE.TITLE;
        this.round = 0;
        this.score = 0;
        this.hiScore = parseInt(localStorage.getItem('bc_hi') || '0');
        this.lives = 3;
        this.hasSavedProgress = this.checkSavedProgress();
        this.continueSelected = false;

        // 游戏对象
        this.player = null;
        this.enemies = [];
        this.playerBullets = [];
        this.enemyBullets = [];
        this.explosions = [];
        this.powerups = [];
        this.hitEffects = [];  // 子弹击中时的视觉特效
        this.map = null;
        this.screenFlash = 0;  // 屏幕闪白计数器

        // 砖墙子块状态 (每个砖墙瓦片由4个8x8子块组成)
        // subState: 0=已消失, 1=存在, 2=闪烁中
        // 结构: this.brickState[y][x] = [tl, tr, bl, br] (左上/右上/左下/右下)
        this.brickState = [];

        // 敌人管理
        this.enemiesSpawned = 0;
        this.enemiesKilled = 0;
        this.totalEnemies = 20;
        this.enemiesPerWave = 4;
        this.waveInterval = 1800;   // 1800帧 (30秒，原版FC波次间隔)
        this.spawnTimer = 0;
        this.lastWaveSpawned = 0;

        // 敌人子弹池 (最多3发)
        this.enemyBulletPool = [];
        this.maxEnemyBullets = 3;  // 原版FC最多3发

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
        this.fireRate = 30;  // 原版FC初始30帧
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
        this.sound.playTitleBgm();
    }

    setupInput() {
        document.addEventListener('keydown', e => {
            // 恢复AudioContext (处理浏览器自动播放策略)
            if (this.sound && this.sound.resumeAudio) {
                this.sound.resumeAudio();
            }

            if (e.key === 'p' || e.key === 'P') {
                if (this.state === STATE.PLAYING) {
                    this.paused = !this.paused;
                    if (this.paused) {
                        this.sound.stopBgm();  // 暂停时停止BGM
                    } else {
                        this.sound.playBgm();  // 恢复时重新播放BGM
                    }
                }
                return;
            }
            if (e.key === 'r' || e.key === 'R') {
                this.resetGame();
                return;
            }
            if (this.state === STATE.TITLE) {
                if (this.hasSavedProgress && (e.key === '2')) {
                    // 直接选择继续
                    this.continueSelected = true;
                    this.loadProgress();
                    return;
                }
                if (this.hasSavedProgress && (e.key === '1' || (!this.continueSelected && (e.key === 'Enter' || e.key === ' ')))) {
                    // 选择新游戏
                    this.continueSelected = false;
                    this.startRound();
                    return;
                }
                if (this.continueSelected && (e.key === 'Enter' || e.key === ' ')) {
                    // 确认继续
                    this.loadProgress();
                    this.continueSelected = false;
                    return;
                }
                if (!this.hasSavedProgress && (e.key === 'Enter' || e.key === ' ')) {
                    // 无存档，直接开始
                    this.startRound();
                }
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
        this.screenFlash = 0;
        localStorage.removeItem('bc_progress');
        this.hasSavedProgress = false;
    }

    checkSavedProgress() {
        const saved = localStorage.getItem('bc_progress');
        return saved !== null;
    }

    saveProgress() {
        const progress = {
            round: this.round,
            score: this.score,
            lives: this.lives,
            hiScore: this.hiScore
        };
        localStorage.setItem('bc_progress', JSON.stringify(progress));
    }

    loadProgress() {
        const saved = localStorage.getItem('bc_progress');
        if (saved) {
            const progress = JSON.parse(saved);
            this.round = progress.round;
            this.score = progress.score;
            this.lives = progress.lives;
            this.hiScore = progress.hiScore;
            return true;
        }
        return false;
    }

    startRound() {
        this.round++;
        if (this.round > 3) this.round = 1;
        this.state = STATE.ROUND_START;
        this.sound.playRound();
    }

    beginPlay() {
        this.state = STATE.PLAYING;
        this.screenFlash = 0;
        this.initLevel();
        this.sound.stopBgm();  // 先停止可能正在播放的开始音效
        this.sound.playBgm();  // 开始游戏BGM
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

        // 设置本关敌人数和波次
        const ratio = ENEMY_SPAWN_RATIO[(this.round - 1) % 3];
        this.totalEnemies = ratio.total;
        this.enemiesPerWave = ratio.perWave;

        // 初始化砖墙子块状态
        this.brickState = [];
        for (let y = 0; y < GRID_H; y++) {
            this.brickState[y] = [];
            for (let x = 0; x < GRID_W; x++) {
                if (this.map[y][x] === T_BRICK) {
                    // 4个子块都是"存在"状态
                    this.brickState[y][x] = [1, 1, 1, 1];
                } else {
                    this.brickState[y][x] = null;
                }
            }
        }

        // 重置
        this.enemies = [];
        this.playerBullets = [];
        this.enemyBullets = [];
        this.explosions = [];
        this.powerups = [];
        this.hitEffects = [];  // 击中特效

        this.enemiesSpawned = 0;
        this.enemiesKilled = 0;
        this.lastWaveSpawned = 0;
        this.spawnTimer = 0;

        // 原版FC固定敌人生成队列（第1关：18轻型+2速度型，第2关：14轻型+4速度型+2中型，第3关：10轻型+6速度型+3中型+1重型）
        this.enemySpawnQueue = [];
        for (let i = 0; i < ratio.light; i++) this.enemySpawnQueue.push(E_LIGHT);
        for (let i = 0; i < ratio.speed; i++) this.enemySpawnQueue.push(E_SPEED);
        for (let i = 0; i < ratio.medium; i++) this.enemySpawnQueue.push(E_MEDIUM);
        for (let i = 0; i < ratio.heavy; i++) this.enemySpawnQueue.push(E_HEAVY);
        // 打乱顺序（原版FC实际上是按顺序生成的，但视觉上看起来随机）
        for (let i = this.enemySpawnQueue.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.enemySpawnQueue[i], this.enemySpawnQueue[j]] = [this.enemySpawnQueue[j], this.enemySpawnQueue[i]];
        }

        this.baseAlive = true;
        this.baseSteel = false;
        this.baseSteelTimer = 0;

        this.fireLevel = 0;
        this.fireRate = 30;   // 原版FC初始30帧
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
            spawnY: PLAYER_SPAWN_Y,
            onIce: false,    // 是否在冰面上
            slideDir: -1,    // 滑动方向，-1表示不滑动
            lastX: PLAYER_SPAWN_X * TILE,
            lastY: PLAYER_SPAWN_Y * TILE
        };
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
        this.updateHitEffects();
        this.updatePowerups();
        this.updateBrickFlash();
        this.updateTimers();
        this.checkCollisions();
        this.checkWin();
        this.checkLose();
    }

    updatePlayer() {
        if (!this.player || !this.player.alive) return;

        const p = this.player;
        const input = this.input.get();

        // 记录上一帧位置用于震动检测
        p.lastX = p.x;
        p.lastY = p.y;

        // 检查玩家是否在冰面上
        const playerTileX = Math.floor((p.x + 8) / TILE);
        const playerTileY = Math.floor((p.y + 8) / TILE);
        p.onIce = (this.map[playerTileY] && this.map[playerTileY][playerTileX] === T_ICE);

        // 移动
        let dx = 0, dy = 0;
        let newDir = p.dir;

        if (input.up) { dy = -1; newDir = DIR_UP; }
        if (input.down) { dy = 1; newDir = DIR_DOWN; }
        if (input.left) { dx = -1; newDir = DIR_LEFT; }
        if (input.right) { dx = 1; newDir = DIR_RIGHT; }

        if (p.onIce) {
            // 冰面滑动逻辑
            if (p.slideDir !== -1) {
                // 正在滑动，继续滑动直到撞墙或离开冰面
                const slideDx = DX[p.slideDir];
                const slideDy = DY[p.slideDir];
                const newX = p.x + slideDx;
                const newY = p.y + slideDy;

                if (!this.collidesMap(newX, newY, 12, 12)) {
                    p.x = Math.max(TILE, Math.min(newX, (GRID_W - 2) * TILE));
                    p.y = Math.max(TILE, Math.min(newY, (GRID_H - 2) * TILE));
                    p.dir = p.slideDir;

                    // 检查滑动后是否还在冰面上
                    const newTileX = Math.floor((p.x + 8) / TILE);
                    const newTileY = Math.floor((p.y + 8) / TILE);
                    if (this.map[newTileY][newTileX] !== T_ICE) {
                        p.slideDir = -1;  // 离开冰面，停止滑动
                    }
                } else {
                    // 撞墙，停止滑动
                    p.slideDir = -1;
                }
            } else if (dx !== 0 || dy !== 0) {
                // 有新输入，开始新的滑动
                p.dir = newDir;
                p.slideDir = newDir;
                const newX = p.x + dx;
                const newY = p.y + dy;

                if (!this.collidesMap(newX, newY, 12, 12)) {
                    p.x = Math.max(TILE, Math.min(newX, (GRID_W - 2) * TILE));
                    p.y = Math.max(TILE, Math.min(newY, (GRID_H - 2) * TILE));
                }
            }
        } else {
            // 非冰面，正常移动 - 分离X/Y碰撞检测（滑壁效果）
            p.slideDir = -1;  // 清除滑动状态

            // 移动间隔控制（原版FC节奏，每2帧移动1像素）
            p.moveInterval = (p.moveInterval || 0) + 1;
            if (p.moveInterval >= 2) {
                p.moveInterval = 0;
            }

            if (dx !== 0 || dy !== 0) {
                p.dir = newDir;
                // 分离检测：可以分别沿X或Y方向滑动
                // 只有在移动间隔到达时才实际移动
                if (p.moveInterval === 0) {
                    if (dx !== 0 && !this.collidesMap(p.x + dx, p.y, 12, 12)) {
                        p.x += dx;
                    }
                    if (dy !== 0 && !this.collidesMap(p.x, p.y + dy, 12, 12)) {
                        p.y += dy;
                    }
                }
                // 边界限制
                p.x = Math.max(TILE, Math.min(p.x, (GRID_W - 2) * TILE));
                p.y = Math.max(TILE, Math.min(p.y, (GRID_H - 2) * TILE));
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

        // 原版FC：无星星时必须等子弹消失才能发下一发
        if (this.fireLevel === 0) {
            // 检查是否有活跃子弹
            const hasActiveBullet = this.playerBullets.length > 0;
            if (hasActiveBullet) return; // 必须等子弹消失

            // 单发，子弹速度2px/帧
            const bx = p.x + 6 + DX[p.dir] * 12;
            const by = p.y + 6 + DY[p.dir] * 12;
            this.playerBullets.push({ x: bx, y: by, dir: p.dir, speed: 2 });
        } else if (this.fireLevel === 1) {
            // 快速单发，子弹速度3px/帧
            const bx = p.x + 6 + DX[p.dir] * 12;
            const by = p.y + 6 + DY[p.dir] * 12;
            this.playerBullets.push({ x: bx, y: by, dir: p.dir, speed: 3 });
        } else if (this.fireLevel === 2) {
            // LV2: 双发紧间隔，子弹速度3px/帧，可穿钢
            if (this.playerBullets.length >= 2) return; // 限制2发
            const offsets = [-2, 2];
            for (const ox of offsets) {
                let bx, by;
                if (p.dir === DIR_UP || p.dir === DIR_DOWN) {
                    bx = p.x + 6 + ox;
                    by = p.y + 6 + DY[p.dir] * 12;
                } else {
                    bx = p.x + 6 + DX[p.dir] * 12;
                    by = p.y + 6 + ox;
                }
                this.playerBullets.push({ x: bx, y: by, dir: p.dir, speed: 3, pierce: 1 });
            }
        } else {
            // LV3: 双发宽间隔，子弹速度3px/帧，可穿钢
            if (this.playerBullets.length >= 2) return; // 限制2发
            const offsets = [-4, 4];
            for (const ox of offsets) {
                let bx, by;
                if (p.dir === DIR_UP || p.dir === DIR_DOWN) {
                    bx = p.x + 6 + ox;
                    by = p.y + 6 + DY[p.dir] * 12;
                } else {
                    bx = p.x + 6 + DX[p.dir] * 12;
                    by = p.y + 6 + ox;
                }
                this.playerBullets.push({ x: bx, y: by, dir: p.dir, speed: 3, pierce: 1 });
            }
        }

        this.fireCooldown = this.fireRate;
        this.sound.playShoot();
    }

    updatePlayerBullets() {
        for (let i = this.playerBullets.length - 1; i >= 0; i--) {
            const b = this.playerBullets[i];
            const bulletSpeed = b.speed || 2; // 原版FC：无星星2px/帧，1星+ 3px/帧

            b.x += DX[b.dir] * bulletSpeed;
            b.y += DY[b.dir] * bulletSpeed;

            // 边界碰撞 - 检查子弹任何边缘是否超出画布
            const bulletHalf = 2;
            const leftEdge = b.x - bulletHalf;
            const rightEdge = b.x + bulletHalf;
            const topEdge = b.y - bulletHalf;
            const bottomEdge = b.y + bulletHalf;

            if (rightEdge >= WIDTH || bottomEdge >= HEIGHT || leftEdge < 0 || topEdge < 0) {
                // 原版FC：子弹碰边界时有爆炸效果和音效
                this.addExplosion(b.x, b.y);
                this.addHitEffect(b.x, b.y, 'boundary', b.dir);
                this.sound.playBoundaryHit();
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
                // 砖墙破坏：逐8x8子块消失
                const hitSubBlocks = this.hitBrickSubBlock(tx, ty, b.x, b.y, b.pierce ? 2 : 1);
                if (!b.pierce) {
                    this.playerBullets.splice(i, 1);
                }
                if (hitSubBlocks > 0) {
                    this.addExplosion(b.x, b.y);
                    this.addHitEffect(b.x, b.y, 'brick', b.dir);
                    this.sound.playHit();
                }
                continue;
            }

            if (tile === T_STEEL) {
                // 原版FC：0星不能穿钢，2/3星可以穿透
                if (b.pierce) {
                    // 穿钢弹继续飞行（不销毁）
                } else {
                    this.addExplosion(b.x, b.y);
                    this.addHitEffect(b.x, b.y, 'steel', b.dir);
                    this.playerBullets.splice(i, 1);
                    this.sound.playBulletHitSteel();
                }
                continue;
            }
        }
    }

    updateEnemies() {
        if (this.enemiesFrozen) return;

        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const e = this.enemies[i];

            // 检查是否在冰面上
            const enemyTileX = Math.floor((e.x + 8) / TILE);
            const enemyTileY = Math.floor((e.y + 8) / TILE);
            e.onIce = (this.map[enemyTileY] && this.map[enemyTileY][enemyTileX] === T_ICE);
            e.actuallyMoved = false;  // 重置移动标记

            // AI移动
            if (!e.onIce) {
                // 非冰面，正常随机移动
                e.moveTimer++;
                if (e.moveTimer > 60) {
                    e.moveTimer = 0;
                    e.dir = Math.floor(Math.random() * 4);
                }
                e.slideDir = -1;  // 清除滑动状态
            } else if (e.slideDir === -1) {
                // 在冰面上且没有滑动方向，随机选择一个方向开始滑动
                e.slideDir = Math.floor(Math.random() * 4);
            }

            // 移动间隔控制（原版FC节奏）
            e.moveInterval = (e.moveInterval || 0) + 1;
            const moveThreshold = Math.max(2, 3 - ENEMY_DATA[e.type].speed);  // 速度越快，间隔越短
            if (e.moveInterval < moveThreshold) {
                continue;  // 跳过本次移动
            }
            e.moveInterval = 0;

            // 移动
            const speed = ENEMY_DATA[e.type].speed;
            const moveDir = (e.onIce && e.slideDir !== -1) ? e.slideDir : e.dir;
            const newX = e.x + DX[moveDir] * speed;
            const newY = e.y + DY[moveDir] * speed;

            if (!this.collidesMap(newX, newY, 12, 12)) {
                e.x = newX;
                e.y = newY;
                e.actuallyMoved = true;  // 标记实际移动了
                if (e.onIce) {
                    e.dir = e.slideDir;  // 滑动时保持滑动方向
                    // 检查滑动后是否还在冰面上
                    const newTileX = Math.floor((e.x + 8) / TILE);
                    const newTileY = Math.floor((e.y + 8) / TILE);
                    if (this.map[newTileY][newTileX] !== T_ICE) {
                        e.slideDir = -1;  // 离开冰面，停止滑动
                    }
                }
            } else {
                // 撞墙时不换方向，保持当前方向
                // 等待 moveTimer > 60 时统一换方向（原版FC行为）
                // 冰面上 slideDir 保持，等碰撞解决
            }

            // 边界
            e.x = Math.max(TILE, Math.min(e.x, (GRID_W - 2) * TILE));
            e.y = Math.max(TILE, Math.min(e.y, (GRID_H - 2) * TILE));

            // 射击 (降低频率让玩家更轻松)
            e.shootTimer--;
            if (e.shootTimer <= 0 && this.enemyBullets.length < this.maxEnemyBullets) {
                if (Math.random() < 0.05) {  // 原版FC约5%射击概率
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

                // 红色闪烁坦克100%掉落道具（6种均等概率）
                if (e.isRedFlash) {
                    this.spawnPowerup(e.x, e.y, true);  // 强制掉落
                } else if (Math.random() < 0.05) {
                    this.spawnPowerup(e.x, e.y, false);  // 5%概率掉落
                }
            }
        }
    }

    enemyShoot(e) {
        if (this.enemyBullets.length >= this.maxEnemyBullets) return;

        const bx = e.x + 6 + DX[e.dir] * 12;
        const by = e.y + 6 + DY[e.dir] * 12;

        // 原版FC：中型/绿色坦克子弹速度3px/帧，其他2.5px/帧
        const bulletSpeed = (e.type === E_MEDIUM) ? 3 : 2.5;

        this.enemyBullets.push({
            x: bx, y: by, dir: e.dir, speed: bulletSpeed
        });

        this.sound.playEnemyShoot();
    }

    updateEnemyBullets() {
        for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
            const b = this.enemyBullets[i];
            const bulletSpeed = b.speed || 2; // 原版FC：普通2px/帧，速射型3px/帧

            b.x += DX[b.dir] * bulletSpeed;
            b.y += DY[b.dir] * bulletSpeed;

            // 边界碰撞 - 检查子弹任何边缘是否超出画布
            const bulletHalf = 2;
            const leftEdge = b.x - bulletHalf;
            const rightEdge = b.x + bulletHalf;
            const topEdge = b.y - bulletHalf;
            const bottomEdge = b.y + bulletHalf;

            if (rightEdge >= WIDTH || bottomEdge >= HEIGHT || leftEdge < 0 || topEdge < 0) {
                // 原版FC：子弹碰边界时有爆炸效果和音效
                this.addExplosion(b.x, b.y);
                this.addHitEffect(b.x, b.y, 'boundary', b.dir);
                this.sound.playBoundaryHit();
                this.enemyBullets.splice(i, 1);
                continue;
            }

            // 地图碰撞
            const tx = Math.floor(b.x / TILE);
            const ty = Math.floor(b.y / TILE);

            if (tx >= 0 && tx < GRID_W && ty >= 0 && ty < GRID_H) {
                const tile = this.map[ty][tx];

                if (tile === T_BRICK) {
                    // 敌方子弹也按子块破坏（但始终只破坏1个）
                    this.hitBrickSubBlock(tx, ty, b.x, b.y, 1);
                    this.addExplosion(b.x, b.y);
                    this.addHitEffect(b.x, b.y, 'brick', b.dir);
                    this.enemyBullets.splice(i, 1);
                    this.sound.playHit();
                    continue;
                }

                if (tile === T_STEEL) {
                    this.addExplosion(b.x, b.y);
                    this.addHitEffect(b.x, b.y, 'steel', b.dir);
                    this.enemyBullets.splice(i, 1);
                    this.sound.playBulletHitSteel();
                    continue;
                }

                if (tile === T_WATER || tile === T_FOREST || tile === T_ICE) {
                    // 水、森林、冰面：子弹可穿透
                } else if (tile === T_BASE && this.baseAlive) {
                    if (!this.baseSteel) {
                        this.baseAlive = false;
                        this.map[ty][tx] = T_EMPTY;
                        this.addExplosion(b.x, b.y, 'base');
                        this.enemyBullets.splice(i, 1);
                        this.sound.playBaseExplosion();
                        continue;
                    }
                }
            }

            // 玩家碰撞（4x4碰撞箱）
            if (this.player && this.player.alive) {
                // 敌方子弹4x4碰撞箱
                const bLeft = b.x - 2, bRight = b.x + 2;
                const bTop = b.y - 2, bBottom = b.y + 2;
                // 玩家12x12碰撞箱
                const pLeft = this.player.x + 2, pRight = this.player.x + 14;
                const pTop = this.player.y + 2, pBottom = this.player.y + 14;

                if (bRight > pLeft && bLeft < pRight && bBottom > pTop && bTop < pBottom) {
                    if (this.playerInvincible) {
                        // 头盔激活：子弹被弹开/销毁
                        this.addExplosion(b.x, b.y);
                        this.enemyBullets.splice(i, 1);
                        this.sound.playHit();
                    } else {
                        this.playerHit();
                        this.enemyBullets.splice(i, 1);
                    }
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

                // 新一波生成时播放警告音（第一波除外）
                if (this.enemiesSpawned > 0 && this.enemiesSpawned % this.enemiesPerWave === 0) {
                    this.sound.playEnemyWarning();
                }

                // 生成一波敌人
                for (let i = 0; i < this.enemiesPerWave && this.enemiesSpawned < this.totalEnemies; i++) {
                    const spawnIdx = this.enemiesSpawned % 4;
                    const sp = SPAWN_POINTS[spawnIdx];

                    // 检查出生点是否可用于16x16坦克（检查周围1格范围）
                    if (!this.isSpawnPointClear(sp.x, sp.y)) {
                        // 出生点不空，跳过本次生成
                        continue;
                    }

                    // 原版FC: 敌人出生时会破坏出生点的砖墙
                    const spawnTile = this.map[sp.y][sp.x];
                    if (spawnTile === T_BRICK) {
                        // 清除砖墙
                        this.map[sp.y][sp.x] = T_EMPTY;
                        this.brickState[sp.y][sp.x] = null;
                    }

                    // 从固定队列中取类型（原版FC前三关固定配比）
                    const type = this.enemySpawnQueue[this.enemiesSpawned];

                    // 原版FC: 敌人朝向玩家位置生成
                    const dx = PLAYER_SPAWN_X * TILE - sp.x * TILE;
                    const dy = PLAYER_SPAWN_Y * TILE - sp.y * TILE;
                    let spawnDir = DIR_DOWN;
                    if (Math.abs(dx) > Math.abs(dy)) {
                        spawnDir = dx > 0 ? DIR_RIGHT : DIR_LEFT;
                    } else {
                        spawnDir = dy > 0 ? DIR_DOWN : DIR_UP;
                    }

                    this.enemies.push({
                        x: sp.x * TILE,
                        y: sp.y * TILE,
                        dir: spawnDir,
                        type: type,
                        alive: true,
                        hp: ENEMY_DATA[type].hp,
                        moveTimer: 0,
                        actuallyMoved: false,  // 用于震动检测
                        shootTimer: 60,
                        isRedFlash: false,  // 初始为false，后在特定回合激活
                        onIce: false,
                        slideDir: -1
                    });

                    // 红色闪烁状态：第4、11、18台坦克触发（索引3、10、17）
                    const redFlashIndex = this.enemiesSpawned;
                    if (redFlashIndex === 3 || redFlashIndex === 10 || redFlashIndex === 17) {
                        this.enemies[this.enemies.length - 1].isRedFlash = true;
                    }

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
            // 森林(T_FOREST)和冰面(T_ICE)坦克可通行，子弹可穿透
            if (tile === T_BRICK || tile === T_STEEL || tile === T_WATER) return true;
        }
        return false;
    }

    /**
     * 检查出生点是否可用于16x16坦克生成
     * 检查出生点及其周围1格范围内是否有不可通行的墙体
     */
    isSpawnPointClear(spX, spY) {
        // 检查出生点周围2x2区域（因为坦克是16x16，占1格但需要空间）
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                const checkX = spX + dx;
                const checkY = spY + dy;

                // 边界检查
                if (checkX < 0 || checkX >= GRID_W || checkY < 0 || checkY >= GRID_H) {
                    return false;
                }

                const tile = this.map[checkY][checkX];
                // 砖墙、钢铁、水不能通行
                if (tile === T_BRICK || tile === T_STEEL || tile === T_WATER) {
                    return false;
                }
            }
        }
        return true;
    }

    updateExplosions() {
        for (let i = this.explosions.length - 1; i >= 0; i--) {
            const exp = this.explosions[i];
            exp.frame++;
            const maxFrames = exp.type === 'base' ? 30 : 20;
            if (exp.frame > maxFrames) {
                this.explosions.splice(i, 1);
            }
        }
    }

    // game-ui-elements.html §08: 击中特效更新
    updateHitEffects() {
        for (let i = this.hitEffects.length - 1; i >= 0; i--) {
            this.hitEffects[i].frame++;
            if (this.hitEffects[i].frame > 15) {  // 击中特效持续15帧
                this.hitEffects.splice(i, 1);
            }
        }
    }

    spawnPowerup(x, y, forced = false) {
        // 红色闪烁坦克掉落时：如果已有道具则替换
        if (!forced && this.powerups.length > 0) return;
        if (forced && this.powerups.length > 0) {
            this.powerups.pop();  // 移除旧道具
        }

        // 6种道具均等概率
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
        this.sound.playPowerup();
        switch (p.type) {
            case 'star':
                this.fireLevel = Math.min(3, this.fireLevel + 1);
                this.fireRate = 20;  // 原版FC: 所有等级都是20帧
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
        // 玩家子弹 vs 敌人（4x4碰撞箱）
        for (let bi = this.playerBullets.length - 1; bi >= 0; bi--) {
            const b = this.playerBullets[bi];
            // 子弹4x4碰撞箱：b.x±2, b.y±2
            const bLeft = b.x - 2, bRight = b.x + 2;
            const bTop = b.y - 2, bBottom = b.y + 2;

            for (const e of this.enemies) {
                if (!e.alive) continue;
                // 敌人12x12碰撞箱：e.x+2到e.x+14
                const eLeft = e.x + 2, eRight = e.x + 14;
                const eTop = e.y + 2, eBottom = e.y + 14;

                if (bRight > eLeft && bLeft < eRight && bBottom > eTop && bTop < eBottom) {
                    e.hp--;
                    if (e.hp <= 0) {
                        e.alive = false;
                    }
                    this.playerBullets.splice(bi, 1);
                    break;
                }
            }
        }

        // 玩家子弹 vs 敌方子弹（4x4碰撞箱互撞）
        for (let pi = this.playerBullets.length - 1; pi >= 0; pi--) {
            const pb = this.playerBullets[pi];
            const pbLeft = pb.x - 2, pbRight = pb.x + 2;
            const pbTop = pb.y - 2, pbBottom = pb.y + 2;

            for (let ei = this.enemyBullets.length - 1; ei >= 0; ei--) {
                const eb = this.enemyBullets[ei];
                const ebLeft = eb.x - 2, ebRight = eb.x + 2;
                const ebTop = eb.y - 2, ebBottom = eb.y + 2;

                if (pbRight > ebLeft && pbLeft < ebRight && pbBottom > ebTop && pbTop < ebBottom) {
                    // 两弹相遇，互相销毁
                    this.playerBullets.splice(pi, 1);
                    this.enemyBullets.splice(ei, 1);
                    this.addExplosion((pb.x + eb.x) / 2, (pb.y + eb.y) / 2);
                    this.sound.playHit();
                    break;
                }
            }
        }
    }

    playerHit() {
        if (!this.player || !this.player.alive) return;
        if (this.playerInvincible) return;

        this.addExplosion(this.player.x + 8, this.player.y + 8);
        this.sound.playPlayerDeath();

        // 火力降级
        this.fireLevel = 0;
        this.fireRate = 30;  // 原版FC初始30帧

        this.lives--;

        if (this.lives <= 0) {
            this.player.alive = false;
            this.state = STATE.GAME_OVER;
            this.sound.stopBgm();  // 停止BGM
            this.sound.playGameOver();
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

    addExplosion(x, y, type = 'normal') {
        this.explosions.push({ x, y, frame: 0, type });
        // 霓虹灯效果：爆炸时全屏闪白0.1秒
        if (type === 'base') {
            this.screenFlash = 6; // 约0.1秒@60fps
        }
    }

    /**
     * 添加击中特效 (game-ui-elements.html §08 Hit Effects)
     * @param {number} x - 击中位置X
     * @param {number} y - 击中位置Y
     * @param {string} hitType - 击中类型: 'brick', 'steel', 'water'
     * @param {number} dir - 子弹方向
     */
    addHitEffect(x, y, hitType, dir = 0) {
        this.hitEffects.push({ x, y, frame: 0, type: hitType, dir });
    }

    /**
     * 处理砖墙子块被击中
     * @param {number} tx - 瓦片X坐标
     * @param {number} ty - 瓦片Y坐标
     * @param {number} bx - 子弹X坐标
     * @param {number} by - 子弹Y坐标
     * @param {number} count - 摧毁的子块数量（普通子弹1个，强化子弹2个）
     * @returns {number} 实际摧毁的子块数量
     */
    hitBrickSubBlock(tx, ty, bx, by, count) {
        const brick = this.brickState[ty][tx];
        if (!brick) return 0;

        // 确定子弹命中哪个8x8子块
        // bx, by是子弹中心坐标
        const localX = bx - tx * TILE;  // 0-15
        const localY = by - ty * TILE;  // 0-15

        // 子块索引: 0=左上, 1=右上, 2=左下, 3=右下
        const subIdx = (localY < 8 ? 0 : 2) + (localX >= 8 ? 1 : 0);

        let destroyed = 0;

        // 先标记被击中的子块为闪烁状态（1帧）
        if (brick[subIdx] === 1) {
            brick[subIdx] = 2;  // 闪烁状态
            destroyed = 1;
        }

        // 如果是强化子弹且还有配额，随机再摧毁一个相邻子块
        if (count > 1) {
            // 找一个已存在但未闪烁的相邻子块
            const adjacent = [];
            if (subIdx === 0 || subIdx === 1) {
                // 上排，尝试找下排的
                if (brick[2] === 1) adjacent.push(2);
                if (brick[3] === 1) adjacent.push(3);
            } else {
                // 下排，尝试找上排的
                if (brick[0] === 1) adjacent.push(0);
                if (brick[1] === 1) adjacent.push(1);
            }
            if (adjacent.length > 0) {
                const pick = adjacent[Math.floor(Math.random() * adjacent.length)];
                brick[pick] = 2;
                destroyed++;
            }
        }

        // 检查是否所有子块都已消失
        if (brick[0] === 0 && brick[1] === 0 && brick[2] === 0 && brick[3] === 0) {
            this.map[ty][tx] = T_EMPTY;
            this.brickState[ty][tx] = null;
        }

        return destroyed;
    }

    /**
     * 更新砖墙闪烁状态（每帧调用）
     * 将闪烁状态(2)的子块转为消失状态(0)
     */
    updateBrickFlash() {
        for (let y = 0; y < GRID_H; y++) {
            for (let x = 0; x < GRID_W; x++) {
                const brick = this.brickState[y][x];
                if (brick) {
                    for (let j = 0; j < 4; j++) {
                        if (brick[j] === 2) {  // 闪烁状态
                            brick[j] = 0;  // 1帧后消失
                        }
                    }
                    // 再次检查是否全部消失
                    if (brick[0] === 0 && brick[1] === 0 && brick[2] === 0 && brick[3] === 0) {
                        this.map[y][x] = T_EMPTY;
                        this.brickState[y][x] = null;
                    }
                }
            }
        }
    }

    checkWin() {
        if (this.enemiesKilled >= this.totalEnemies && this.enemies.length === 0) {
            this.state = STATE.STAGE_CLEAR;
            this.sound.stopBgm();  // 停止游戏BGM
            this.sound.playClear();
            // 保存当前进度
            this.saveProgress();
        }
    }

    checkLose() {
        if (!this.baseAlive) {
            this.state = STATE.GAME_OVER;
            this.sound.stopBgm();  // 停止BGM
            this.sound.playGameOver();
            if (this.score > this.hiScore) {
                this.hiScore = this.score;
                localStorage.setItem('bc_hi', this.hiScore.toString());
            }
        }
    }

    render() {
        // 深灰色背景（#1a1a1a）让地形更可见
        this.ctx.fillStyle = '#1a1a1a';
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
        const ctx = this.ctx;
        const W = WIDTH;
        const H = HEIGHT;

        // 背景渐变
        const bgGrad = ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, H);
        bgGrad.addColorStop(0, '#1a1a25');
        bgGrad.addColorStop(1, '#0a0a12');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, W, H);

        // 扫描线效果
        ctx.fillStyle = 'rgba(0,0,0,0.1)';
        for (let y = 0; y < H; y += 4) {
            ctx.fillRect(0, y, W, 2);
        }

        // ===== 金属立体标题 =====
        const titleY = 65;
        const titleSize = 28;

        // 绘制"BATTLE"
        ctx.save();
        ctx.textAlign = 'center';

        // BATTLE 阴影层
        ctx.fillStyle = '#1a1a1a';
        ctx.font = `bold ${titleSize}px "Press Start 2P", monospace`;
        ctx.fillText('BATTLE', W/2, titleY + 3);

        // BATTLE 金属渐变
        const battleGrad = ctx.createLinearGradient(0, titleY - titleSize, 0, titleY + 5);
        battleGrad.addColorStop(0, '#ffffff');
        battleGrad.addColorStop(0.3, '#e0e0e0');
        battleGrad.addColorStop(0.5, '#c0c0c0');
        battleGrad.addColorStop(0.7, '#a0a0a0');
        battleGrad.addColorStop(1, '#808080');
        ctx.fillStyle = battleGrad;
        ctx.fillText('BATTLE', W/2, titleY);

        // BATTLE 高光
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.font = `bold ${titleSize}px "Press Start 2P", monospace`;
        ctx.fillText('BATTLE', W/2, titleY - 2);

        // CITY 阴影层
        ctx.fillStyle = '#1a1a1a';
        ctx.fillText('CITY', W/2, titleY + titleSize + 8);

        // CITY 金属渐变
        const cityGrad = ctx.createLinearGradient(0, titleY + titleSize - 10, 0, titleY + titleSize + 18);
        cityGrad.addColorStop(0, '#ffffff');
        cityGrad.addColorStop(0.3, '#e0e0e0');
        cityGrad.addColorStop(0.5, '#c0c0c0');
        cityGrad.addColorStop(0.7, '#a0a0a0');
        cityGrad.addColorStop(1, '#808080');
        ctx.fillStyle = cityGrad;
        ctx.fillText('CITY', W/2, titleY + titleSize + 5);

        // CITY 高光
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.fillText('CITY', W/2, titleY + titleSize + 3);

        ctx.restore();

        // ===== 1985 副标题 =====
        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#666';
        ctx.font = '10px "Press Start 2P", monospace';
        ctx.fillText('1985', W/2, titleY + titleSize + 28);
        ctx.restore();

        // ===== HI-SCORE =====
        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#888';
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.fillText('HI-SCORE', W/2, 165);
        ctx.fillStyle = '#FFF';
        ctx.font = '10px "Press Start 2P", monospace';
        ctx.fillText('20000', W/2, 182);
        ctx.restore();

        // ===== 菜单选项 =====
        ctx.save();
        ctx.textAlign = 'center';
        const menuY = 210;
        const blinkOn = Math.floor(this.frame / 25) % 2 === 0;

        // 1 PLAYER（选中）
        ctx.fillStyle = blinkOn ? '#FFF' : '#888';
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.fillText('1 PLAYER', W/2, menuY);

        // 2 PLAYERS
        ctx.fillStyle = '#666';
        ctx.font = '8px "Press Start 2P", monospace';
        ctx.fillText('2 PLAYERS', W/2, menuY + 22);
        ctx.restore();

        // ===== PRESS SPACE =====
        ctx.save();
        ctx.textAlign = 'center';
        const spaceY = menuY + 60;
        if (blinkOn) {
            ctx.fillStyle = '#888';
            ctx.font = '7px "Press Start 2P", monospace';
            ctx.fillText('PRESS SPACE', W/2, spaceY);
        }
        ctx.restore();

        // ===== 版权信息 =====
        ctx.save();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#444';
        ctx.font = '5px "Press Start 2P", monospace';
        ctx.fillText('© BANDAI 1985', W/2, H - 25);
        ctx.restore();
    }

    // 标题画面坦克绘制辅助函数
    drawTitleTank(x, y, color, dir) {
        const ctx = this.ctx;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(dir * Math.PI / 2);

        const darker = this.shadeColor(color, -30);
        const lighter = this.shadeColor(color, 30);

        // 履带
        ctx.fillStyle = darker;
        ctx.fillRect(-12, -10, 4, 20);
        ctx.fillRect(8, -10, 4, 20);

        // 车身
        ctx.fillStyle = color;
        ctx.fillRect(-7, -7, 14, 14);

        // 炮管
        ctx.fillStyle = lighter;
        ctx.fillRect(-2, -14, 4, 8);

        ctx.restore();
    }

    shadeColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max(0, Math.min(255, (num >> 16) + amt));
        const G = Math.max(0, Math.min(255, (num >> 8 & 0x00FF) + amt));
        const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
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
        // 保存context状态
        this.ctx.save();

        // 原版FC HUD高度16px (两行: SCORE/HI/ROUND + TANKS)
        // 地图从Y=16开始（原版FC精确布局）
        const HUD_HEIGHT = 16;
        this.ctx.beginPath();
        this.ctx.rect(0, HUD_HEIGHT, WIDTH, HEIGHT - HUD_HEIGHT);
        this.ctx.clip();

        // 地图
        for (let y = 0; y < GRID_H; y++) {
            for (let x = 0; x < GRID_W; x++) {
                const tile = this.map[y][x];
                const px = x * TILE;
                const py = y * TILE;

                switch (tile) {
                    case T_BRICK: this.renderBrickWithSubBlocks(px, py, x, y); break;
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
            if (this.spriteManager && this.spriteManager.loaded) {
                // 霓虹灯效果：青色光晕 + 拖尾
                this.ctx.shadowColor = '#00FFFF';
                this.ctx.shadowBlur = 6;
                // 拖尾
                this.ctx.fillStyle = 'rgba(0, 255, 255, 0.5)';
                if (b.dir === DIR_UP) this.ctx.fillRect(b.x - 2, b.y + 2, 4, 4);
                else if (b.dir === DIR_DOWN) this.ctx.fillRect(b.x - 2, b.y - 6, 4, 4);
                else if (b.dir === DIR_LEFT) this.ctx.fillRect(b.x + 2, b.y - 2, 4, 4);
                else this.ctx.fillRect(b.x - 6, b.y - 2, 4, 4);
                this.spriteManager.drawBullet(b.x, b.y, true);
                this.ctx.shadowBlur = 0;
            } else {
                // Fallback: 霓虹灯效果
                this.ctx.shadowColor = '#00FFFF';
                this.ctx.shadowBlur = 6;
                this.ctx.fillStyle = 'rgba(0, 255, 255, 0.5)';
                if (b.dir === DIR_UP) this.ctx.fillRect(b.x - 2, b.y + 2, 4, 4);
                else if (b.dir === DIR_DOWN) this.ctx.fillRect(b.x - 2, b.y - 6, 4, 4);
                else if (b.dir === DIR_LEFT) this.ctx.fillRect(b.x + 2, b.y - 2, 4, 4);
                else this.ctx.fillRect(b.x - 6, b.y - 2, 4, 4);
                this.ctx.fillStyle = '#FFEB3B';
                this.ctx.fillRect(b.x - 2, b.y - 2, 4, 4);
                this.ctx.shadowBlur = 0;
            }
        }

        // 敌人子弹
        for (const b of this.enemyBullets) {
            if (this.spriteManager && this.spriteManager.loaded) {
                // 霓虹灯效果：红色光晕 + 拖尾
                this.ctx.shadowColor = '#FF0000';
                this.ctx.shadowBlur = 6;
                this.ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
                if (b.dir === DIR_UP) this.ctx.fillRect(b.x - 2, b.y + 2, 4, 4);
                else if (b.dir === DIR_DOWN) this.ctx.fillRect(b.x - 2, b.y - 6, 4, 4);
                else if (b.dir === DIR_LEFT) this.ctx.fillRect(b.x + 2, b.y - 2, 4, 4);
                else this.ctx.fillRect(b.x - 6, b.y - 2, 4, 4);
                this.spriteManager.drawBullet(b.x, b.y, false);
                this.ctx.shadowBlur = 0;
            } else {
                // Fallback: 霓虹灯效果
                this.ctx.shadowColor = '#FF0000';
                this.ctx.shadowBlur = 6;
                this.ctx.fillStyle = 'rgba(255, 0, 0, 0.5)';
                if (b.dir === DIR_UP) this.ctx.fillRect(b.x - 2, b.y + 2, 4, 4);
                else if (b.dir === DIR_DOWN) this.ctx.fillRect(b.x - 2, b.y - 6, 4, 4);
                else if (b.dir === DIR_LEFT) this.ctx.fillRect(b.x + 2, b.y - 2, 4, 4);
                else this.ctx.fillRect(b.x - 6, b.y - 2, 4, 4);
                this.ctx.fillStyle = '#FFF';
                this.ctx.fillRect(b.x - 2, b.y - 2, 4, 4);
                this.ctx.shadowBlur = 0;
            }
        }

        // 爆炸
        for (const exp of this.explosions) {
            this.renderExplosion(exp);
        }

        // 击中特效 (game-ui-elements.html §08 Hit Effects)
        for (const hit of this.hitEffects) {
            this.renderHitEffect(hit);
        }

        // 霓虹灯效果：全屏闪白
        if (this.screenFlash > 0) {
            this.ctx.fillStyle = `rgba(255, 255, 255, ${this.screenFlash / 6 * 0.5})`;
            this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
            this.screenFlash--;
        }

        // 恢复context，绘制HUD（在最上层）
        this.ctx.restore();
        this.renderHUD();
    }

    /**
     * 渲染原版FC风格HUD（画在游戏画面上方）
     * 第一行显示：SCORE | HI | ROUND
     */
    renderHUD() {
        // HUD半透明黑色背景
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        this.ctx.fillRect(0, 0, WIDTH, 32);

        const hudY = 10; // Y位置

        // 第一行：SCORE + 数字 | HI + 数字 | ROUND + 数字
        this.ctx.fillStyle = '#FFF';
        this.ctx.font = '8px "Press Start 2P", monospace';

        // SCORE + 数字（左侧）
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`SCORE ${this.score}`, 8, hudY);

        // HI + 数字（中间偏左）
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`HI ${this.hiScore}`, 100, hudY);

        // ROUND + 数字（中间偏右）
        this.ctx.textAlign = 'left';
        this.ctx.fillText(`ROUND ${this.round}`, 180, hudY);

        // 第二行左侧：坦克图标表示生命
        const livesY = hudY + 14;
        for (let i = 0; i < this.lives; i++) {
            const iconX = 8 + i * 12;
            // 黄色小坦克图标（原版FC玩家坦克颜色）
            this.ctx.fillStyle = '#FFD700';
            this.ctx.fillRect(iconX, livesY - 6, 8, 8);
        }

        // 第二行右侧：敌人剩余数量
        this.ctx.textAlign = 'right';
        const enemyLeft = this.totalEnemies - this.enemiesKilled;
        this.ctx.fillText(`ENEMY ${enemyLeft}`, 248, livesY);
    }

    // ========== Sprite绘制方法 ==========

    drawTileSprite(x, y, type) {
        if (!this.spriteManager || !this.spriteManager.loaded) {
            // Fallback: fillRect
            switch (type) {
                case T_BRICK: this._drawBrickFallback(x, y); break;
                case T_STEEL: this._drawSteelFallback(x, y); break;
                case T_WATER: this._drawWaterFallback(x, y); break;
                case T_FOREST: this._drawForestFallback(x, y); break;
                case T_ICE: this._drawIceFallback(x, y); break;
                case T_BASE: this._drawBaseFallback(x, y); break;
            }
            return;
        }

        // 使用精灵图渲染
        switch (type) {
            case T_BRICK:
                this.spriteManager.drawTile(x, y, 1); // Ground.png 列1
                break;
            case T_STEEL:
                // 霓虹灯效果：金属反光
                this.ctx.shadowColor = '#FFFFFF';
                this.ctx.shadowBlur = 4;
                this.spriteManager.drawTile(x, y, 2); // Ground.png 列2
                this.ctx.shadowBlur = 0;
                break;
            case T_WATER:
                this.spriteManager.drawTile(x, y, 3); // Ground.png 列3
                break;
            case T_FOREST:
                this.spriteManager.drawTile(x, y, 5); // Ground.png 列5
                break;
            case T_ICE:
                this.spriteManager.drawTile(x, y, 4); // Ground.png 列4
                break;
            case T_BASE:
                // 基地使用 General-Sprites.png
                this.spriteManager.drawBase(x, y, this.baseSteel);
                break;
        }
    }

    renderBrick(x, y)    { this.drawTileSprite(x, y, T_BRICK); }

    /**
     * 渲染砖墙（带8x8子块状态和闪烁效果）
     */
    renderBrickWithSubBlocks(x, y, tileX, tileY) {
        const brick = this.brickState[tileY][tileX];
        if (!brick) return;

        // 子块位置偏移: 0=左上, 1=右上, 2=左下, 3=右下
        const positions = [
            { sx: 0, sy: 0 },  // 左上
            { sx: 8, sy: 0 },  // 右上
            { sx: 0, sy: 8 },  // 左下
            { sx: 8, sy: 8 }   // 右下
        ];

        for (let i = 0; i < 4; i++) {
            if (brick[i] === 0) continue;  // 已消失

            const pos = positions[i];
            const subX = x + pos.sx;
            const subY = y + pos.sy;

            if (brick[i] === 2) {
                // 闪烁状态：白色/反色
                this.ctx.fillStyle = '#FFF';
                this.ctx.fillRect(subX, subY, 8, 8);
            } else {
                // 正常状态：渲染普通砖块
                if (this.spriteManager && this.spriteManager.loaded) {
                    this.spriteManager.drawBrickSubBlock(subX, subY, i);
                } else {
                    this._drawBrickSubBlockFallback(subX, subY, i);
                }
            }
        }
    }

    _drawBrickSubBlockFallback(x, y, subIdx) {
        // 基础砖块色
        this.ctx.fillStyle = '#CC6633';
        this.ctx.fillRect(x, y, 8, 8);
        this.ctx.fillStyle = '#A0522D';
        // 砖块纹理
        if (subIdx === 0 || subIdx === 2) {
            this.ctx.fillRect(x+1, y+1, 3, 3);
            this.ctx.fillRect(x+5, y+5, 2, 2);
        } else {
            this.ctx.fillRect(x+4, y+1, 3, 3);
            this.ctx.fillRect(x+1, y+5, 2, 2);
        }
        this.ctx.fillStyle = '#5D3A1A';
        // 砖缝
        if (subIdx === 0 || subIdx === 1) {
            this.ctx.fillRect(x, y+7, 8, 1);
        }
        if (subIdx === 0 || subIdx === 2) {
            this.ctx.fillRect(x+7, y, 1, 8);
        }
    }

    renderSteel(x, y)    { this.drawTileSprite(x, y, T_STEEL); }
    renderWater(x, y)   { this.drawTileSprite(x, y, T_WATER); }
    renderForest(x, y)  { this.drawTileSprite(x, y, T_FOREST); }
    renderIce(x, y)     { this.drawTileSprite(x, y, T_ICE); }
    renderBase(x, y)    { this.drawTileSprite(x, y, T_BASE); }

    renderPowerup(p) {
        const powerupIndex = { star: 0, bomb: 1, clock: 2, helmet: 3, shovel: 4, tank: 5 };
        const glowColors = { star: '#FFD700', bomb: '#FF0000', clock: '#00FFFF', helmet: '#C0C0C0', shovel: '#8B4513', tank: '#4CAF50' };
        const idx = powerupIndex[p.type];

        // 霓虹灯效果：道具对应颜色光晕
        this.ctx.shadowColor = glowColors[p.type] || '#FFFFFF';
        this.ctx.shadowBlur = 6;

        if (this.spriteManager && this.spriteManager.loaded && idx !== undefined) {
            this.spriteManager.drawPowerup(p.x, p.y, idx, this.frame);
        } else {
            // Fallback
            const colors = { star: '#FFD700', bomb: '#333', clock: '#00BFFF', helmet: '#808080', shovel: '#8B4513', tank: '#4CAF50' };
            this.ctx.fillStyle = colors[p.type] || '#FFF';
            this.ctx.fillRect(p.x, p.y, 16, 16);
        }

        // 闪烁
        if (Math.floor(this.frame / 10) % 2 === 0) {
            this.ctx.fillStyle = 'rgba(255,255,255,0.4)';
            this.ctx.fillRect(p.x, p.y, 16, 16);
        }

        this.ctx.shadowBlur = 0;
    }

    renderPlayer() {
        const p = this.player;
        const x = Math.floor(p.x);
        const y = Math.floor(p.y);

        if (this.playerInvincible && Math.floor(this.frame / 5) % 2 === 0) return;

        // 移动时1px震动效果
        const isMoving = p.lastX !== p.x || p.lastY !== p.y;
        const shake = isMoving ? (this.frame % 4 === 1 ? -1 : this.frame % 4 === 3 ? 1 : 0) : 0;

        if (this.spriteManager && this.spriteManager.loaded) {
            // 霓虹灯效果：金色光晕
            this.ctx.shadowColor = '#FFD700';
            this.ctx.shadowBlur = 8;
            this.spriteManager.drawPlayerTank(x, y + shake, p.dir, Math.floor(this.frame / 8) % 2);
            this.ctx.shadowBlur = 0;
        } else {
            this._drawPlayerFallback(x, y + shake, p.dir);
        }
    }

    renderEnemy(e) {
        const x = Math.floor(e.x);
        const y = Math.floor(e.y);

        // 红色闪烁状态：1帧正常色+1帧纯红交替
        const isFlashing = e.isRedFlash && Math.floor(this.frame / 8) % 2 === 0;
        // 移动时1px震动效果
        const shake = e.actuallyMoved ? (this.frame % 4 === 1 ? -1 : this.frame % 4 === 3 ? 1 : 0) : 0;

        if (this.spriteManager && this.spriteManager.loaded) {
            // 霓虹灯效果：敌方对应颜色光晕
            const glowColors = ['#808080', '#00BFFF', '#32CD32', '#4169E1', '#FF0000'];
            this.ctx.shadowColor = glowColors[e.type] || '#808080';
            this.ctx.shadowBlur = 6;
            this.spriteManager.drawEnemyTank(x, y + shake, e.type, e.dir, Math.floor(this.frame / 8) % 2, isFlashing);
            this.ctx.shadowBlur = 0;
        } else {
            this._drawEnemyFallback(x, y + shake, e.type, e.dir, isFlashing);
        }
    }

    // ========== Fallback 绘制（当sprite未加载时） ==========

    _drawBrickFallback(x, y) {
        this.ctx.fillStyle = '#CC6633';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#A0522D';
        this.ctx.fillRect(x+1, y+1, 6, 6);
        this.ctx.fillRect(x+9, y+9, 6, 6);
        this.ctx.fillStyle = '#5D3A1A';
        this.ctx.fillRect(x+8, y, 1, TILE);
        this.ctx.fillRect(x, y+8, TILE, 1);
    }

    _drawSteelFallback(x, y) {
        // 霓虹灯效果：金属反光
        this.ctx.shadowColor = '#FFFFFF';
        this.ctx.shadowBlur = 4;

        this.ctx.fillStyle = '#888888';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#AAAAAA';
        this.ctx.fillRect(x+2, y+2, 5, 5);
        this.ctx.fillRect(x+9, y+9, 5, 5);
        // 金属高光
        this.ctx.fillStyle = '#CCCCCC';
        this.ctx.fillRect(x+3, y+3, 2, 2);
        this.ctx.fillRect(x+10, y+10, 2, 2);

        this.ctx.shadowBlur = 0;
    }

    _drawWaterFallback(x, y) {
        this.ctx.fillStyle = '#1E90FF';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#4169E1';
        const offset = Math.sin(this.frame * 0.1 + x * 0.1) * 2;
        this.ctx.fillRect(x+3, y+5+offset, 8, 2);
        this.ctx.fillRect(x+6, y+10+offset, 8, 2);
    }

    _drawForestFallback(x, y) {
        this.ctx.fillStyle = '#228B22';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#32CD32';
        this.ctx.fillRect(x+3, y+8, 2, 8);
        this.ctx.fillRect(x+7, y+6, 2, 10);
        this.ctx.fillRect(x+11, y+8, 2, 8);
    }

    _drawIceFallback(x, y) {
        this.ctx.fillStyle = '#E0FFFF';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+2, y+2, 4, 4);
        this.ctx.fillRect(x+10, y+10, 4, 4);
    }

    _drawBaseFallback(x, y) {
        if (!this.baseAlive) return;
        if (this.baseSteel) {
            this._drawSteelFallback(x, y);
            return;
        }

        // 霓虹灯效果：金色脉冲光晕
        const pulse = 5 + Math.sin(this.frame * 0.1) * 5;
        this.ctx.shadowColor = '#FFD700';
        this.ctx.shadowBlur = pulse;

        this.ctx.fillStyle = '#CC6633';
        this.ctx.fillRect(x, y, TILE, TILE);
        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+2, y+2, 12, 12);
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(x+3, y+3, 10, 10);
        this.ctx.fillStyle = '#FFF';
        this.ctx.fillRect(x+4, y+4, 8, 8);
        this.ctx.fillStyle = '#FFD700';
        this.ctx.fillRect(x+7, y-2, 2, 6);
        this.ctx.fillStyle = '#FF0000';
        this.ctx.fillRect(x+9, y-2, 5, 4);

        // 重置光晕
        this.ctx.shadowBlur = 0;
    }

    _drawPlayerFallback(x, y, dir) {
        // 原版FC 16x16坦克规格
        const color = '#c19a6b';
        const darker = this.shadeColor(color, -30);
        const lighter = this.shadeColor(color, 30);
        const cx = x + 8, cy = y + 8;
        this.ctx.save();
        this.ctx.translate(cx, cy);
        this.ctx.rotate(dir * Math.PI / 2);

        // 履带部分 - 16x16内
        this.ctx.fillStyle = darker;
        this.ctx.fillRect(-6, -7, 2, 14);  // 左履带
        this.ctx.fillRect(4, -7, 2, 14);   // 右履带

        // 履带细节
        this.ctx.fillStyle = color;
        const trackOffset = (this.frame % 4) * 1;
        for (let i = -1; i <= 1; i++) {
            this.ctx.fillRect(-5, i * 4 + trackOffset - 1, 1, 2);
            this.ctx.fillRect(5, i * 4 + trackOffset - 1, 1, 2);
        }

        // 车身主体 - 8x8中心
        this.ctx.fillStyle = color;
        this.ctx.fillRect(-4, -4, 8, 8);
        this.ctx.fillStyle = darker;
        this.ctx.fillRect(-4, -4, 8, 1);
        this.ctx.fillRect(-4, 3, 8, 1);
        this.ctx.fillStyle = lighter;
        this.ctx.fillRect(-3, -3, 6, 1);

        // 炮塔
        this.ctx.fillStyle = darker;
        this.ctx.fillRect(-3, -3, 6, 6);
        this.ctx.fillStyle = color;
        this.ctx.fillRect(-1, -8, 2, 6);  // 炮管
        this.ctx.fillStyle = lighter;
        this.ctx.fillRect(-1, -8, 2, 1);

        this.ctx.restore();
    }

    _drawEnemyFallback(x, y, type, dir, isFlashing) {
        // 原版FC 16x16坦克规格，根据类型变色
        const colors = [
            ['#888888', '#666666', '#aaaaaa'],   // 轻型
            ['#00BFFF', '#0099cc', '#66ddff'],   // 速度型
            ['#32CD32', '#228822', '#66ff66'],   // 中型
            ['#4169E1', '#2a4a8a', '#6699ff'],   // 重型
            ['#FF4444', '#aa2222', '#ff6666'],   // BOSS
        ];
        const [color, darker, lighter] = colors[type] || colors[0];
        const displayColor = isFlashing ? '#FF4444' : color;
        const displayDark = isFlashing ? '#aa2222' : darker;

        const cx = x + 8, cy = y + 8;
        this.ctx.save();
        this.ctx.translate(cx, cy);
        this.ctx.rotate(dir * Math.PI / 2);

        // 履带部分 - 16x16内
        this.ctx.fillStyle = displayDark;
        this.ctx.fillRect(-6, -7, 2, 14);  // 左履带
        this.ctx.fillRect(4, -7, 2, 14);   // 右履带

        // 履带细节
        this.ctx.fillStyle = displayColor;
        const trackOffset = (this.frame % 4) * 1;
        for (let i = -1; i <= 1; i++) {
            this.ctx.fillRect(-5, i * 4 + trackOffset - 1, 1, 2);
            this.ctx.fillRect(5, i * 4 + trackOffset - 1, 1, 2);
        }

        // 车身主体 - 8x8中心
        this.ctx.fillStyle = displayColor;
        this.ctx.fillRect(-4, -4, 8, 8);
        this.ctx.fillStyle = displayDark;
        this.ctx.fillRect(-4, -4, 8, 1);
        this.ctx.fillRect(-4, 3, 8, 1);

        // 炮塔
        this.ctx.fillStyle = displayDark;
        this.ctx.fillRect(-3, -3, 6, 6);
        this.ctx.fillStyle = displayColor;
        this.ctx.fillRect(-1, -8, 2, 6);  // 炮管
        this.ctx.fillStyle = lighter;
        this.ctx.fillRect(-1, -8, 2, 1);

        this.ctx.restore();
    }

    shadeColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max(0, Math.min(255, (num >> 16) + amt));
        const G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amt));
        const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }

    renderExplosion(exp) {
        const isBase = exp.type === 'base';
        const maxFrames = isBase ? 30 : 20;
        const scale = isBase ? 2 : 1;
        const t = exp.frame;

        // game-ui-elements.html §08: 4阶段渐进式爆炸动画
        // 阶段1: 白色闪光核心 (帧0-4)
        if (t < 4) {
            const progress = t / 4;
            const radius = (4 + progress * 8) * scale;

            // 径向渐变核心
            const gradient = this.ctx.createRadialGradient(exp.x, exp.y, 0, exp.x, exp.y, radius);
            gradient.addColorStop(0, `rgba(255, 255, 200, ${1 - progress * 0.5})`);
            gradient.addColorStop(0.4, `rgba(255, 200, 100, ${1 - progress * 0.5})`);
            gradient.addColorStop(1, `rgba(255, 100, 0, 0)`);

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(exp.x, exp.y, radius, 0, Math.PI * 2);
            this.ctx.fill();

            // 8个闪光粒子向外扩散
            for (let i = 0; i < 8; i++) {
                const angle = (i / 8) * Math.PI * 2 + progress * 0.5;
                const dist = progress * 12 * scale;
                const px = exp.x + Math.cos(angle) * dist;
                const py = exp.y + Math.sin(angle) * dist;
                const pSize = (3 - progress * 2) * scale;
                this.ctx.fillStyle = `rgba(255, 255, 150, ${1 - progress})`;
                this.ctx.fillRect(px - pSize/2, py - pSize/2, pSize, pSize);
            }
        }
        // 阶段2: 橙色扩展 + 碎片飞散 (帧5-12)
        else if (t < 12) {
            const progress = (t - 4) / 8;
            const radius = (8 + progress * 10) * scale;

            // 橙色到红色渐变
            const gradient = this.ctx.createRadialGradient(exp.x, exp.y, 0, exp.x, exp.y, radius);
            gradient.addColorStop(0, `rgba(255, 200, 50, ${1 - progress * 0.3})`);
            gradient.addColorStop(0.5, `rgba(255, 120, 0, ${1 - progress * 0.5})`);
            gradient.addColorStop(1, `rgba(200, 50, 0, 0)`);

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(exp.x, exp.y, radius, 0, Math.PI * 2);
            this.ctx.fill();

            // 方块碎片飞散
            const numDebris = 6 + Math.floor(progress * 4);
            for (let i = 0; i < numDebris; i++) {
                const angle = (i / numDebris) * Math.PI * 2 + progress * 2;
                const dist = progress * 20 * scale;
                const px = exp.x + Math.cos(angle) * dist;
                const py = exp.y + Math.sin(angle) * dist;
                const dSize = (4 - progress * 2) * scale;
                this.ctx.fillStyle = `rgba(255, ${150 - progress * 80}, 50, ${1 - progress * 0.7})`;
                this.ctx.fillRect(px - dSize/2, py - dSize/2, dSize, dSize);
            }
        }
        // 阶段3: 红色外焰收缩 (帧13-18)
        else if (t < 18) {
            const progress = (t - 12) / 6;
            const radius = (18 - progress * 10) * scale;

            // 红色渐变消失
            const gradient = this.ctx.createRadialGradient(exp.x, exp.y, 0, exp.x, exp.y, radius);
            gradient.addColorStop(0, `rgba(255, 100, 0, ${0.6 - progress * 0.4})`);
            gradient.addColorStop(0.6, `rgba(200, 50, 0, ${0.4 - progress * 0.3})`);
            gradient.addColorStop(1, `rgba(150, 0, 0, 0)`);

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(exp.x, exp.y, radius, 0, Math.PI * 2);
            this.ctx.fill();

            // 残余粒子继续扩散
            for (let i = 0; i < 4; i++) {
                const angle = (i / 4) * Math.PI * 2 + 0.5;
                const dist = (12 + progress * 8) * scale;
                const px = exp.x + Math.cos(angle) * dist;
                const py = exp.y + Math.sin(angle) * dist;
                const pSize = (2 - progress) * scale;
                if (pSize > 0) {
                    this.ctx.fillStyle = `rgba(255, 80, 0, ${0.5 - progress * 0.5})`;
                    this.ctx.fillRect(px - pSize/2, py - pSize/2, pSize, pSize);
                }
            }
        }
        // 阶段4: 灰色烟雾消散 (帧19-30)
        else if (t < maxFrames) {
            const progress = (t - 18) / (maxFrames - 18);
            const alpha = Math.max(0, 0.4 - progress * 0.4);
            const radius = (8 + progress * 8) * scale;

            // 灰色烟雾
            const gradient = this.ctx.createRadialGradient(exp.x, exp.y, 0, exp.x, exp.y, radius);
            gradient.addColorStop(0, `rgba(120, 120, 120, ${alpha})`);
            gradient.addColorStop(1, `rgba(80, 80, 80, 0)`);

            this.ctx.fillStyle = gradient;
            this.ctx.beginPath();
            this.ctx.arc(exp.x, exp.y, radius, 0, Math.PI * 2);
            this.ctx.fill();
        }
    }

    /**
     * 渲染击中特效 (game-ui-elements.html §08 Hit Effects)
     * @param {Object} hit - 击中特效对象 {x, y, frame, type, dir}
     */
    renderHitEffect(hit) {
        const ctx = this.ctx;
        const t = hit.frame;
        const maxFrames = 15;
        const progress = t / maxFrames;
        const alpha = 1 - progress;

        ctx.save();

        if (hit.type === 'brick') {
            // 墙壁碎裂效果 - 向外扩散的碎片
            const cx = hit.x;
            const cy = hit.y;

            // 中心闪光
            const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 10 * (1 - progress * 0.5));
            gradient.addColorStop(0, `rgba(200, 180, 160, ${alpha * 0.8})`);
            gradient.addColorStop(1, `rgba(180, 80, 40, 0)`);
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(cx, cy, 10 * (1 - progress * 0.5), 0, Math.PI * 2);
            ctx.fill();

            // 6个碎块向外飞散
            for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2 + 0.3;
                const dist = progress * 15 + Math.random() * 3;
                const px = cx + Math.cos(angle) * dist;
                const py = cy + Math.sin(angle) * dist + progress * 8;  // 重力下落
                const pSize = (4 - progress * 2) * (0.8 + Math.random() * 0.4);
                if (pSize > 0) {
                    ctx.fillStyle = `rgba(180, 80, 40, ${alpha})`;
                    ctx.fillRect(px - pSize/2, py - pSize/2, pSize, pSize * 0.6);
                }
            }

            // 尘埃粒子
            for (let i = 0; i < 4; i++) {
                const angle = (i / 4) * Math.PI * 2 + 0.7;
                const dist = progress * 10;
                const px = cx + Math.cos(angle) * dist;
                const py = cy + Math.sin(angle) * dist;
                ctx.fillStyle = `rgba(150, 120, 100, ${alpha * 0.5})`;
                ctx.fillRect(px - 2, py - 2, 3, 3);
            }
        } else if (hit.type === 'steel') {
            // 钢铁弹开效果 - 圆环冲击波
            const cx = hit.x;
            const cy = hit.y;

            // 中心白点
            ctx.fillStyle = `rgba(255, 255, 200, ${alpha * 0.8})`;
            ctx.beginPath();
            ctx.arc(cx, cy, 4 * (1 - progress), 0, Math.PI * 2);
            ctx.fill();

            // 冲击波圆环
            ctx.strokeStyle = `rgba(200, 200, 200, ${alpha})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.arc(cx, cy, 6 + progress * 15, 0, Math.PI * 2);
            ctx.stroke();

            // 12个金属火花向外飞散
            for (let i = 0; i < 12; i++) {
                const angle = (i / 12) * Math.PI * 2 + progress * 2;
                const dist = progress * 20;
                const px = cx + Math.cos(angle) * dist;
                const py = cy + Math.sin(angle) * dist;
                const pSize = 3 * (1 - progress * 0.5);
                ctx.fillStyle = `rgba(255, ${150 + Math.random() * 100}, 0, ${alpha})`;
                ctx.fillRect(px - pSize/2, py - pSize/2, pSize, pSize);
            }
        } else if (hit.type === 'steel_crack') {
            // 穿甲裂纹效果 - 放射状裂纹
            const cx = hit.x;
            const cy = hit.y;

            // 中心火光
            const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, 8);
            gradient.addColorStop(0, `rgba(255, 200, 100, ${alpha})`);
            gradient.addColorStop(1, `rgba(255, 100, 50, 0)`);
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(cx, cy, 8, 0, Math.PI * 2);
            ctx.fill();

            // 6条裂纹向外扩展
            ctx.strokeStyle = `rgba(255, 100, 50, ${alpha})`;
            ctx.lineWidth = 2;
            for (let i = 0; i < 6; i++) {
                const angle = (i / 6) * Math.PI * 2;
                const len = 8 + progress * 15;
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
                ctx.stroke();
            }

            // 中心热点
            ctx.fillStyle = `rgba(255, 255, 200, ${alpha})`;
            ctx.beginPath();
            ctx.arc(cx, cy, 3, 0, Math.PI * 2);
            ctx.fill();
        } else if (hit.type === 'water') {
            // 水花效果 - 同心圆波纹
            const cx = hit.x;
            const cy = hit.y;

            // 多层波纹
            for (let ring = 0; ring < 3; ring++) {
                const ringProgress = Math.max(0, progress - ring * 0.15);
                if (ringProgress > 0 && ringProgress < 1) {
                    const radius = ringProgress * 12;
                    const ringAlpha = (1 - ringProgress) * alpha;
                    ctx.strokeStyle = `rgba(100, 150, 255, ${ringAlpha})`;
                    ctx.lineWidth = 2 - ringProgress;
                    ctx.beginPath();
                    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                    ctx.stroke();
                }
            }

            // 水滴粒子
            for (let i = 0; i < 4; i++) {
                const angle = (i / 4) * Math.PI * 2 + 0.5;
                const dist = progress * 8;
                const px = cx + Math.cos(angle) * dist;
                const py = cy + Math.sin(angle) * dist;
                ctx.fillStyle = `rgba(150, 200, 255, ${alpha * 0.7})`;
                ctx.beginPath();
                ctx.arc(px, py, 2 * (1 - progress), 0, Math.PI * 2);
                ctx.fill();
            }
        } else if (hit.type === 'boundary') {
            // 边界碰撞效果 - 低沉撞击火花
            const cx = hit.x;
            const cy = hit.y;

            // 中心白点闪烁
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.9})`;
            ctx.beginPath();
            ctx.arc(cx, cy, 5 * (1 - progress * 0.7), 0, Math.PI * 2);
            ctx.fill();

            // 4个小型碎片向内弹
            for (let i = 0; i < 4; i++) {
                const angle = (i / 4) * Math.PI * 2 + hit.dir * Math.PI / 2;
                const dist = (1 - progress) * 8;
                const px = cx + Math.cos(angle) * dist;
                const py = cy + Math.sin(angle) * dist;
                const pSize = 3 * (1 - progress);
                if (pSize > 0) {
                    ctx.fillStyle = `rgba(200, 200, 200, ${alpha})`;
                    ctx.fillRect(px - pSize/2, py - pSize/2, pSize, pSize);
                }
            }
        }

        ctx.restore();
    }

    renderPause() {
        this.ctx.fillStyle = 'rgba(0,0,0,0.5)';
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
