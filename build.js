(() => {
  // src/game/Game.js
  var TILE = 16;
  var GRID_W = 13;
  var GRID_H = 13;
  var WIDTH = 256;
  var HEIGHT = 240;
  var STATE = {
    TITLE: 0,
    ROUND_START: 1,
    PLAYING: 2,
    STAGE_CLEAR: 3,
    GAME_OVER: 4
  };
  var DIR_UP = 0;
  var DIR_RIGHT = 1;
  var DIR_DOWN = 2;
  var DIR_LEFT = 3;
  var DX = [0, 1, 0, -1];
  var DY = [-1, 0, 1, 0];
  var T_EMPTY = 0;
  var T_BRICK = 1;
  var T_STEEL = 2;
  var T_WATER = 3;
  var T_FOREST = 4;
  var T_ICE = 5;
  var T_BASE = 6;
  var E_LIGHT = 0;
  var E_SPEED = 1;
  var E_MEDIUM = 2;
  var E_HEAVY = 3;
  var ENEMY_DATA = [
    { hp: 1, speed: 1, score: 100, color: "#808080" },
    // E_LIGHT Basic
    { hp: 1, speed: 2, score: 200, color: "#00BFFF" },
    // E_SPEED Fast
    { hp: 1, speed: 1, score: 300, color: "#32CD32" },
    // E_MEDIUM Power (速射型子弹3px/帧)
    { hp: 4, speed: 1, score: 400, color: "#4169E1" },
    // E_HEAVY Heavy
    { hp: 1, speed: 1, score: 100, color: "#FF0000" }
    // E_RED Target (继承原类型)
  ];
  var ENEMY_SPAWN_RATIO = [
    { light: 18, speed: 2, medium: 0, heavy: 0, total: 20, perWave: 4 },
    // 第1关: 20个, 5波
    { light: 21, speed: 6, medium: 3, heavy: 0, total: 30, perWave: 6 },
    // 第2关: 30个, 5波
    { light: 20, speed: 12, medium: 6, heavy: 2, total: 40, perWave: 5 }
    // 第3关: 40个, 8波
  ];
  var SPAWN_POINTS = [
    { x: 0, y: 0 },
    { x: 12, y: 0 },
    { x: 0, y: 12 },
    { x: 12, y: 12 }
  ];
  var BASE_X = 6;
  var BASE_Y = 11;
  var PLAYER_SPAWN_X = 1;
  var PLAYER_SPAWN_Y = 12;
  var LEVELS = [
    // 第1关 - 经典布局（1985原版）
    // 基地 3×3: 鹰标在中央(6,11)，周围8格是砖墙底座
    // 基地布局:
    //   [1] [1] [1]
    //   [1] [6] [1]
    //   [1] [1] [1]
    [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=0  空地边界（原版FC）
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=1  空地
      [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
      // y=2  顶部横墙掩护
      [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      // y=3  左竖墙 中竖墙
      [0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      // y=4  同y=3
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0],
      // y=5  右侧小墙
      [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=6  左中横墙
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=7  中央通道
      [0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=8  左下横墙
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=9  下方通道
      [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
      // y=10 基地底座第一行
      [0, 0, 0, 0, 0, 1, 6, 1, 0, 0, 0, 0, 0],
      // y=11 基地中央: 鹰标在中央
      [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0]
      // y=12 基地底座第三行
    ],
    // 第2关 - 对称布局（1985原版）
    [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=0  空地边界
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=1  空地
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=2
      [0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0],
      // y=3  顶部砖墙
      [0, 0, 1, 0, 0, 3, 3, 0, 0, 0, 1, 0, 0],
      // y=4  水障碍
      [0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0],
      // y=5  水障碍
      [0, 0, 0, 0, 0, 1, 6, 1, 0, 0, 0, 0, 0],
      // y=6  基地在中央+3x3保护
      [0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0],
      // y=7  水障碍
      [0, 0, 1, 0, 0, 3, 3, 0, 0, 0, 1, 0, 0],
      // y=8  水障碍
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      // y=9
      [0, 0, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0],
      // y=10 底部砖墙
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=11
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
      // y=12 空地
    ],
    // 第3关 - 迷宫布局（1985原版）
    [
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=0  空地边界
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=1  空地
      [0, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 0],
      // y=2  顶部迷宫
      [0, 0, 1, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0],
      // y=3  钢铁加固
      [0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0],
      // y=4  森林
      [0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0],
      // y=5  中央通道
      [0, 0, 0, 3, 3, 0, 0, 0, 3, 3, 0, 0, 0],
      // y=6  水障碍
      [0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0],
      // y=7  中央通道
      [0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0],
      // y=8  森林
      [0, 0, 1, 0, 0, 2, 0, 0, 0, 0, 1, 0, 0],
      // y=9  钢铁加固
      [0, 0, 1, 1, 1, 1, 6, 1, 1, 1, 1, 0, 0],
      // y=10 底部迷宫+基地3x3保护
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=11
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
      // y=12 空地
    ]
  ];
  var Game = class {
    constructor(canvas, renderer, input, sound) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.renderer = renderer;
      this.spriteManager = renderer.spriteManager;
      this.input = input;
      this.sound = sound;
      this.state = STATE.TITLE;
      this.round = 0;
      this.score = 0;
      this.hiScore = parseInt(localStorage.getItem("bc_hi") || "0");
      this.lives = 3;
      this.hasSavedProgress = this.checkSavedProgress();
      this.continueSelected = false;
      this.player = null;
      this.enemies = [];
      this.playerBullets = [];
      this.enemyBullets = [];
      this.explosions = [];
      this.powerups = [];
      this.map = null;
      this.screenFlash = 0;
      this.brickState = [];
      this.enemiesSpawned = 0;
      this.enemiesKilled = 0;
      this.totalEnemies = 20;
      this.enemiesPerWave = 4;
      this.waveInterval = 1800;
      this.spawnTimer = 0;
      this.lastWaveSpawned = 0;
      this.enemyBulletPool = [];
      this.maxEnemyBullets = 3;
      this.baseX = BASE_X;
      this.baseY = BASE_Y;
      this.baseAlive = true;
      this.baseHP = 1;
      this.baseExposed = false;
      this.baseSteel = false;
      this.baseSteelTimer = 0;
      this.powerupTimer = 0;
      this.fireLevel = 0;
      this.fireRate = 30;
      this.fireCooldown = 0;
      this.paused = false;
      this.playerInvincible = false;
      this.playerInvincibleTimer = 0;
      this.enemiesFrozen = false;
      this.freezeTimer = 0;
      this.frame = 0;
      this.update = this.update.bind(this);
    }
    start() {
      this.ctx.imageSmoothingEnabled = false;
      this.setupInput();
      requestAnimationFrame(this.update);
      this.sound.playStart();
    }
    setupInput() {
      document.addEventListener("keydown", (e) => {
        if (this.sound && this.sound.resumeAudio) {
          this.sound.resumeAudio();
        }
        if (e.key === "p" || e.key === "P") {
          if (this.state === STATE.PLAYING) this.paused = !this.paused;
          return;
        }
        if (e.key === "r" || e.key === "R") {
          this.resetGame();
          return;
        }
        if (this.state === STATE.TITLE) {
          if (this.hasSavedProgress && e.key === "2") {
            this.continueSelected = true;
            this.loadProgress();
            return;
          }
          if (this.hasSavedProgress && (e.key === "1" || !this.continueSelected && (e.key === "Enter" || e.key === " "))) {
            this.continueSelected = false;
            this.startRound();
            return;
          }
          if (this.continueSelected && (e.key === "Enter" || e.key === " ")) {
            this.loadProgress();
            this.continueSelected = false;
            return;
          }
          if (!this.hasSavedProgress && (e.key === "Enter" || e.key === " ")) {
            this.startRound();
          }
        }
        if (this.state === STATE.ROUND_START && (e.key === "Enter" || e.key === " ")) {
          this.beginPlay();
        }
        if ((this.state === STATE.GAME_OVER || this.state === STATE.STAGE_CLEAR) && (e.key === "Enter" || e.key === " ")) {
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
      localStorage.removeItem("bc_progress");
      this.hasSavedProgress = false;
    }
    checkSavedProgress() {
      const saved = localStorage.getItem("bc_progress");
      return saved !== null;
    }
    saveProgress() {
      const progress = {
        round: this.round,
        score: this.score,
        lives: this.lives,
        hiScore: this.hiScore
      };
      localStorage.setItem("bc_progress", JSON.stringify(progress));
    }
    loadProgress() {
      const saved = localStorage.getItem("bc_progress");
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
    }
    nextRound() {
      if (this.state === STATE.GAME_OVER) {
        this.resetGame();
      } else if (this.state === STATE.STAGE_CLEAR) {
        this.startRound();
      }
    }
    initLevel() {
      const levelIndex = (this.round - 1) % LEVELS.length;
      this.map = JSON.parse(JSON.stringify(LEVELS[levelIndex]));
      const ratio = ENEMY_SPAWN_RATIO[(this.round - 1) % 3];
      this.totalEnemies = ratio.total;
      this.enemiesPerWave = ratio.perWave;
      this.brickState = [];
      for (let y = 0; y < GRID_H; y++) {
        this.brickState[y] = [];
        for (let x = 0; x < GRID_W; x++) {
          if (this.map[y][x] === T_BRICK) {
            this.brickState[y][x] = [1, 1, 1, 1];
          } else {
            this.brickState[y][x] = null;
          }
        }
      }
      this.enemies = [];
      this.playerBullets = [];
      this.enemyBullets = [];
      this.explosions = [];
      this.powerups = [];
      this.enemiesSpawned = 0;
      this.enemiesKilled = 0;
      this.lastWaveSpawned = 0;
      this.spawnTimer = 0;
      this.enemySpawnQueue = [];
      for (let i = 0; i < ratio.light; i++) this.enemySpawnQueue.push(E_LIGHT);
      for (let i = 0; i < ratio.speed; i++) this.enemySpawnQueue.push(E_SPEED);
      for (let i = 0; i < ratio.medium; i++) this.enemySpawnQueue.push(E_MEDIUM);
      for (let i = 0; i < ratio.heavy; i++) this.enemySpawnQueue.push(E_HEAVY);
      for (let i = this.enemySpawnQueue.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [this.enemySpawnQueue[i], this.enemySpawnQueue[j]] = [this.enemySpawnQueue[j], this.enemySpawnQueue[i]];
      }
      this.baseAlive = true;
      this.baseHP = 1;
      this.baseExposed = false;
      this.baseSteel = false;
      this.baseSteelTimer = 0;
      this.fireLevel = 0;
      this.fireRate = 30;
      this.fireCooldown = 0;
      this.playerInvincible = false;
      this.playerInvincibleTimer = 0;
      this.enemiesFrozen = false;
      this.freezeTimer = 0;
      this.player = {
        x: PLAYER_SPAWN_X * TILE,
        y: PLAYER_SPAWN_Y * TILE,
        dir: DIR_UP,
        alive: true,
        spawnX: PLAYER_SPAWN_X,
        spawnY: PLAYER_SPAWN_Y,
        onIce: false,
        // 是否在冰面上
        slideDir: -1,
        // 滑动方向，-1表示不滑动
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
    updateTitle() {
    }
    updateRoundStart() {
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
      p.lastX = p.x;
      p.lastY = p.y;
      const playerTileX = Math.floor((p.x + 8) / TILE);
      const playerTileY = Math.floor((p.y + 8) / TILE);
      p.onIce = this.map[playerTileY] && this.map[playerTileY][playerTileX] === T_ICE;
      let dx = 0, dy = 0;
      let newDir = p.dir;
      if (input.up) {
        dy = -1;
        newDir = DIR_UP;
      }
      if (input.down) {
        dy = 1;
        newDir = DIR_DOWN;
      }
      if (input.left) {
        dx = -1;
        newDir = DIR_LEFT;
      }
      if (input.right) {
        dx = 1;
        newDir = DIR_RIGHT;
      }
      if (p.onIce) {
        if (p.slideDir !== -1) {
          const slideDx = DX[p.slideDir];
          const slideDy = DY[p.slideDir];
          const newX = p.x + slideDx;
          const newY = p.y + slideDy;
          if (!this.collidesMap(newX, newY, 12, 12)) {
            p.x = Math.max(TILE, Math.min(newX, (GRID_W - 2) * TILE));
            p.y = Math.max(TILE, Math.min(newY, (GRID_H - 2) * TILE));
            p.dir = p.slideDir;
            const newTileX = Math.floor((p.x + 8) / TILE);
            const newTileY = Math.floor((p.y + 8) / TILE);
            if (this.map[newTileY][newTileX] !== T_ICE) {
              p.slideDir = -1;
            }
          } else {
            p.slideDir = -1;
          }
        } else if (dx !== 0 || dy !== 0) {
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
        p.slideDir = -1;
        if (dx !== 0 || dy !== 0) {
          p.dir = newDir;
          if (dx !== 0 && !this.collidesMap(p.x + dx, p.y, 12, 12)) {
            p.x += dx;
          }
          if (dy !== 0 && !this.collidesMap(p.x, p.y + dy, 12, 12)) {
            p.y += dy;
          }
          p.x = Math.max(TILE, Math.min(p.x, (GRID_W - 2) * TILE));
          p.y = Math.max(TILE, Math.min(p.y, (GRID_H - 2) * TILE));
        }
      }
      if (this.fireCooldown > 0) this.fireCooldown--;
      if (input.shoot && this.fireCooldown === 0) {
        this.playerShoot();
      }
    }
    playerShoot() {
      if (!this.player) return;
      const p = this.player;
      if (this.fireLevel === 0) {
        const hasActiveBullet = this.playerBullets.length > 0;
        if (hasActiveBullet) return;
        const bx = p.x + 6 + DX[p.dir] * 12;
        const by = p.y + 6 + DY[p.dir] * 12;
        this.playerBullets.push({ x: bx, y: by, dir: p.dir, speed: 2 });
      } else if (this.fireLevel === 1) {
        const bx = p.x + 6 + DX[p.dir] * 12;
        const by = p.y + 6 + DY[p.dir] * 12;
        this.playerBullets.push({ x: bx, y: by, dir: p.dir, speed: 3 });
      } else if (this.fireLevel === 2) {
        if (this.playerBullets.length >= 2) return;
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
        if (this.playerBullets.length >= 2) return;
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
        const bulletSpeed = b.speed || 2;
        b.x += DX[b.dir] * bulletSpeed;
        b.y += DY[b.dir] * bulletSpeed;
        if (b.x < 0 || b.x > WIDTH || b.y < 0 || b.y > HEIGHT) {
          this.addExplosion(b.x, b.y);
          this.playerBullets.splice(i, 1);
          continue;
        }
        const tx = Math.floor(b.x / TILE);
        const ty = Math.floor(b.y / TILE);
        if (tx < 0 || tx >= GRID_W || ty < 0 || ty >= GRID_H) {
          this.playerBullets.splice(i, 1);
          continue;
        }
        const tile = this.map[ty][tx];
        if (tile === T_BRICK) {
          const hitSubBlocks = this.hitBrickSubBlock(tx, ty, b.x, b.y, b.pierce ? 2 : 1);
          if (!b.pierce) {
            this.playerBullets.splice(i, 1);
          }
          if (hitSubBlocks > 0) {
            this.addExplosion(b.x, b.y);
            this.sound.playHit();
          }
          continue;
        }
        if (tile === T_STEEL) {
          if (b.pierce) {
          } else {
            this.addExplosion(b.x, b.y);
            this.playerBullets.splice(i, 1);
            this.sound.playBulletHitSteel();
          }
          continue;
        }
        if (tile === T_BASE && this.baseAlive) {
          if (!this.baseSteel) {
            this.baseAlive = false;
            this.map[ty][tx] = T_EMPTY;
            this.addExplosion(b.x, b.y, "base");
            this.sound.playBaseExplosion();
          }
          this.playerBullets.splice(i, 1);
          continue;
        }
      }
    }
    updateEnemies() {
      if (this.enemiesFrozen) return;
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        const enemyTileX = Math.floor((e.x + 8) / TILE);
        const enemyTileY = Math.floor((e.y + 8) / TILE);
        e.onIce = this.map[enemyTileY] && this.map[enemyTileY][enemyTileX] === T_ICE;
        e.actuallyMoved = false;
        if (!e.onIce) {
          e.moveTimer++;
          if (e.moveTimer > 60) {
            e.moveTimer = 0;
            if (Math.random() < 0.8 && this.player && this.player.alive) {
              const dx = this.player.x - e.x;
              const dy = this.player.y - e.y;
              if (Math.abs(dx) > Math.abs(dy)) {
                e.dir = dx > 0 ? DIR_RIGHT : DIR_LEFT;
              } else {
                e.dir = dy > 0 ? DIR_DOWN : DIR_UP;
              }
            } else {
              e.dir = Math.floor(Math.random() * 4);
            }
          }
          e.slideDir = -1;
        } else if (e.slideDir === -1) {
          e.slideDir = Math.floor(Math.random() * 4);
        }
        const speed = ENEMY_DATA[e.type].speed;
        const moveDir = e.onIce && e.slideDir !== -1 ? e.slideDir : e.dir;
        const newX = e.x + DX[moveDir] * speed;
        const newY = e.y + DY[moveDir] * speed;
        if (!this.collidesMap(newX, newY, 12, 12)) {
          e.x = newX;
          e.y = newY;
          e.actuallyMoved = true;
          if (e.onIce) {
            e.dir = e.slideDir;
            const newTileX = Math.floor((e.x + 8) / TILE);
            const newTileY = Math.floor((e.y + 8) / TILE);
            if (this.map[newTileY][newTileX] !== T_ICE) {
              e.slideDir = -1;
            }
          }
        } else {
        }
        if (e.spawnImmune > 0) e.spawnImmune--;
        e.x = Math.max(TILE, Math.min(e.x, (GRID_W - 2) * TILE));
        e.y = Math.max(TILE, Math.min(e.y, (GRID_H - 2) * TILE));
        e.shootTimer--;
        if (e.shootTimer <= 0 && this.enemyBullets.length < this.maxEnemyBullets) {
          if (Math.random() < 0.05) {
            this.enemyShoot(e);
            e.shootTimer = 60;
          }
        }
        if (!e.alive) {
          this.addExplosion(e.x + 8, e.y + 8);
          this.score += ENEMY_DATA[e.type].score;
          this.enemies.splice(i, 1);
          this.enemiesKilled++;
          this.sound.playExplosion();
          if (e.isRedFlash) {
            this.spawnPowerup(e.x, e.y, true);
          } else if (Math.random() < 0.05) {
            this.spawnPowerup(e.x, e.y, false);
          }
        }
      }
    }
    enemyShoot(e) {
      if (this.enemyBullets.length >= this.maxEnemyBullets) return;
      const bx = e.x + 6 + DX[e.dir] * 12;
      const by = e.y + 6 + DY[e.dir] * 12;
      const bulletSpeed = e.type === E_MEDIUM ? 3 : 2;
      this.enemyBullets.push({
        x: bx,
        y: by,
        dir: e.dir,
        speed: bulletSpeed
      });
      this.sound.playEnemyShoot();
    }
    updateEnemyBullets() {
      for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
        const b = this.enemyBullets[i];
        const bulletSpeed = b.speed || 2;
        b.x += DX[b.dir] * bulletSpeed;
        b.y += DY[b.dir] * bulletSpeed;
        if (b.x < 0 || b.x > WIDTH || b.y < 0 || b.y > HEIGHT) {
          this.addExplosion(b.x, b.y);
          this.enemyBullets.splice(i, 1);
          continue;
        }
        const tx = Math.floor(b.x / TILE);
        const ty = Math.floor(b.y / TILE);
        if (tx >= 0 && tx < GRID_W && ty >= 0 && ty < GRID_H) {
          const tile = this.map[ty][tx];
          if (tile === T_BRICK) {
            this.hitBrickSubBlock(tx, ty, b.x, b.y, 1);
            this.addExplosion(b.x, b.y);
            this.enemyBullets.splice(i, 1);
            this.sound.playHit();
            continue;
          }
          if (tile === T_STEEL) {
            this.addExplosion(b.x, b.y);
            this.enemyBullets.splice(i, 1);
            this.sound.playBulletHitSteel();
            continue;
          }
          if (tile === T_WATER || tile === T_FOREST || tile === T_ICE) {
          } else if (tile === T_BASE && this.baseAlive) {
            if (!this.baseSteel) {
              this.baseAlive = false;
              this.map[ty][tx] = T_EMPTY;
              this.addExplosion(b.x, b.y, "base");
              this.enemyBullets.splice(i, 1);
              this.sound.playBaseExplosion();
              continue;
            }
          }
        }
        if (this.player && this.player.alive) {
          const bLeft = b.x - 2, bRight = b.x + 2;
          const bTop = b.y - 2, bBottom = b.y + 2;
          const pLeft = this.player.x + 2, pRight = this.player.x + 14;
          const pTop = this.player.y + 2, pBottom = this.player.y + 14;
          if (bRight > pLeft && bLeft < pRight && bBottom > pTop && bTop < pBottom) {
            if (this.playerInvincible) {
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
    /**
     * 检查出生点是否安全（不在障碍物内）
     * @param {number} sp - 出生点对象 {x, y}
     * @returns {boolean} true=安全，false=不安全
     */
    isSpawnPointSafe(sp) {
      const tile = this.map[sp.y] ? this.map[sp.y][sp.x] : T_EMPTY;
      if (tile === T_STEEL || tile === T_WATER || tile === T_BRICK) {
        return false;
      }
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (dx === 0 && dy === 0) continue;
          const nx = sp.x + dx;
          const ny = sp.y + dy;
          if (nx < 0 || nx >= GRID_W || ny < 0 || ny >= GRID_H) continue;
          const ntile = this.map[ny][nx];
          if (ntile === T_STEEL || ntile === T_WATER) {
            return false;
          }
          if (ntile === T_BRICK) {
            const brick = this.brickState[ny][nx];
            if (brick) {
              const remainingBlocks = brick.filter((b) => b !== 0).length;
              if (remainingBlocks >= 2) {
                return false;
              }
            }
          }
        }
      }
      return true;
    }
    /**
     * 找到下一个可用的安全出生点
     * @returns {object|null} 安全出生点或null（无可用）
     */
    findSafeSpawnPoint() {
      for (let i = 0; i < 4; i++) {
        const spawnIdx = (this.enemiesSpawned + i) % 4;
        const sp = SPAWN_POINTS[spawnIdx];
        if (this.isSpawnPointSafe(sp)) {
          return { sp, spawnIdx };
        }
      }
      return null;
    }
    updateSpawns() {
      const wavesSpawned = Math.floor(this.enemiesSpawned / this.enemiesPerWave);
      if (wavesSpawned >= 5) return;
      if (this.enemies.length <= 2 && this.enemiesSpawned < this.totalEnemies) {
        this.spawnTimer++;
        if (this.spawnTimer >= this.waveInterval) {
          this.spawnTimer = 0;
          if (this.enemiesSpawned > 0 && this.enemiesSpawned % this.enemiesPerWave === 0) {
            this.sound.playEnemyWarning();
          }
          for (let i = 0; i < this.enemiesPerWave && this.enemiesSpawned < this.totalEnemies; i++) {
            const result = this.findSafeSpawnPoint();
            if (!result) {
              break;
            }
            const { sp, spawnIdx } = result;
            const spawnTile = this.map[sp.y][sp.x];
            if (spawnTile === T_BRICK) {
              this.map[sp.y][sp.x] = T_EMPTY;
              this.brickState[sp.y][sp.x] = null;
            }
            const type = this.enemySpawnQueue[this.enemiesSpawned];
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
              type,
              alive: true,
              hp: ENEMY_DATA[type].hp,
              moveTimer: 0,
              actuallyMoved: false,
              shootTimer: 60,
              isRedFlash: false,
              onIce: false,
              slideDir: -1,
              spawnImmune: 2,
              // 2帧预热期，子弹穿过但不受伤
              spawnIdx
            });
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
        if (tile === T_BRICK || tile === T_STEEL || tile === T_WATER) return true;
      }
      return false;
    }
    updateExplosions() {
      for (let i = this.explosions.length - 1; i >= 0; i--) {
        const exp = this.explosions[i];
        exp.frame++;
        const maxFrames = exp.type === "base" ? 30 : 20;
        if (exp.frame > maxFrames) {
          this.explosions.splice(i, 1);
        }
      }
    }
    spawnPowerup(x, y, forced = false) {
      if (!forced && this.powerups.length > 0) return;
      if (forced && this.powerups.length > 0) {
        this.powerups.pop();
      }
      const types = ["star", "bomb", "clock", "helmet", "shovel", "tank"];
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
        case "star":
          this.fireLevel = Math.min(3, this.fireLevel + 1);
          this.fireRate = 20;
          break;
        case "bomb":
          for (const e of this.enemies) {
            this.addExplosion(e.x + 8, e.y + 8);
            this.score += ENEMY_DATA[e.type].score;
            this.enemiesKilled++;
          }
          this.enemies = [];
          this.enemyBullets = [];
          this.sound.playExplosion();
          break;
        case "clock":
          this.enemiesFrozen = true;
          this.freezeTimer = 600;
          break;
        case "helmet":
          this.playerInvincible = true;
          this.playerInvincibleTimer = 450;
          break;
        case "shovel":
          this.baseSteel = true;
          this.baseSteelTimer = 1800;
          break;
        case "tank":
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
      for (let bi = this.playerBullets.length - 1; bi >= 0; bi--) {
        const b = this.playerBullets[bi];
        const bLeft = b.x - 2, bRight = b.x + 2;
        const bTop = b.y - 2, bBottom = b.y + 2;
        for (const e of this.enemies) {
          if (!e.alive) continue;
          if (e.spawnImmune > 0) continue;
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
      for (let pi = this.playerBullets.length - 1; pi >= 0; pi--) {
        const pb = this.playerBullets[pi];
        const pbLeft = pb.x - 2, pbRight = pb.x + 2;
        const pbTop = pb.y - 2, pbBottom = pb.y + 2;
        for (let ei = this.enemyBullets.length - 1; ei >= 0; ei--) {
          const eb = this.enemyBullets[ei];
          const ebLeft = eb.x - 2, ebRight = eb.x + 2;
          const ebTop = eb.y - 2, ebBottom = eb.y + 2;
          if (pbRight > ebLeft && pbLeft < ebRight && pbBottom > ebTop && pbTop < ebBottom) {
            this.playerBullets.splice(pi, 1);
            this.enemyBullets.splice(ei, 1);
            this.addExplosion((pb.x + eb.x) / 2, (pb.y + eb.y) / 2);
            this.sound.playHit();
            break;
          }
        }
      }
      this.checkTankCollisions();
    }
    /**
     * 坦克间碰撞检测 - 使用AABB防止重叠
     */
    checkTankCollisions() {
      const allTanks = this.player && this.player.alive ? [this.player, ...this.enemies] : [...this.enemies];
      for (let i = 0; i < allTanks.length; i++) {
        for (let j = i + 1; j < allTanks.length; j++) {
          const t1 = allTanks[i];
          const t2 = allTanks[j];
          const t1Left = t1.x + 1, t1Right = t1.x + 15;
          const t1Top = t1.y + 1, t1Bottom = t1.y + 15;
          const t2Left = t2.x + 1, t2Right = t2.x + 15;
          const t2Top = t2.y + 1, t2Bottom = t2.y + 15;
          if (t1Right > t2Left && t1Left < t2Right && t1Bottom > t2Top && t1Top < t2Bottom) {
            const overlapX = Math.min(t1Right, t2Right) - Math.max(t1Left, t2Left);
            const overlapY = Math.min(t1Bottom, t2Bottom) - Math.max(t1Top, t2Top);
            if (overlapX < overlapY) {
              const push = overlapX / 2;
              if (t1.x < t2.x) {
                t1.x -= push;
                t2.x += push;
              } else {
                t1.x += push;
                t2.x -= push;
              }
            } else {
              const push = overlapY / 2;
              if (t1.y < t2.y) {
                t1.y -= push;
                t2.y += push;
              } else {
                t1.y += push;
                t2.y -= push;
              }
            }
            t1.x = Math.max(TILE, Math.min(t1.x, (GRID_W - 2) * TILE));
            t1.y = Math.max(TILE, Math.min(t1.y, (GRID_H - 2) * TILE));
            t2.x = Math.max(TILE, Math.min(t2.x, (GRID_W - 2) * TILE));
            t2.y = Math.max(TILE, Math.min(t2.y, (GRID_H - 2) * TILE));
          }
        }
      }
    }
    playerHit() {
      if (!this.player || !this.player.alive) return;
      if (this.playerInvincible) return;
      this.addExplosion(this.player.x + 8, this.player.y + 8);
      this.sound.playPlayerDeath();
      this.fireLevel = 0;
      this.fireRate = 30;
      this.lives--;
      if (this.lives <= 0) {
        this.player.alive = false;
        this.state = STATE.GAME_OVER;
        this.sound.playGameOver();
        if (this.score > this.hiScore) {
          this.hiScore = this.score;
          localStorage.setItem("bc_hi", this.hiScore.toString());
        }
      } else {
        this.player.x = PLAYER_SPAWN_X * TILE;
        this.player.y = PLAYER_SPAWN_Y * TILE;
        this.player.dir = DIR_UP;
        this.playerInvincible = true;
        this.playerInvincibleTimer = 120;
      }
    }
    addExplosion(x, y, type = "normal") {
      this.explosions.push({ x, y, frame: 0, type });
      if (type === "base") {
        this.screenFlash = 6;
      }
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
      const localX = bx - tx * TILE;
      const localY = by - ty * TILE;
      const subIdx = (localY < 8 ? 0 : 2) + (localX >= 8 ? 1 : 0);
      let destroyed = 0;
      if (brick[subIdx] === 1) {
        brick[subIdx] = 2;
        destroyed = 1;
      }
      if (count > 1) {
        const adjacent = [];
        if (subIdx === 0 || subIdx === 1) {
          if (brick[2] === 1) adjacent.push(2);
          if (brick[3] === 1) adjacent.push(3);
        } else {
          if (brick[0] === 1) adjacent.push(0);
          if (brick[1] === 1) adjacent.push(1);
        }
        if (adjacent.length > 0) {
          const pick = adjacent[Math.floor(Math.random() * adjacent.length)];
          brick[pick] = 2;
          destroyed++;
        }
      }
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
              if (brick[j] === 2) {
                brick[j] = 0;
              }
            }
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
        this.sound.playClear();
        this.saveProgress();
      }
    }
    checkLose() {
      if (!this.baseAlive) {
        this.state = STATE.GAME_OVER;
        this.sound.playGameOver();
        if (this.score > this.hiScore) {
          this.hiScore = this.score;
          localStorage.setItem("bc_hi", this.hiScore.toString());
        }
      }
    }
    render() {
      this.ctx.fillStyle = "#1a1a1a";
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
      this.ctx.fillStyle = "#FFD700";
      this.ctx.fillRect(88, 80, 16, 16);
      this.ctx.fillRect(84, 80, 4, 8);
      this.ctx.fillRect(104, 80, 4, 8);
      this.ctx.fillStyle = "#DAA520";
      this.ctx.fillRect(92, 74, 4, 8);
      this.ctx.fillStyle = "#F44336";
      this.ctx.fillRect(152, 80, 16, 16);
      this.ctx.fillRect(148, 80, 4, 8);
      this.ctx.fillRect(168, 80, 4, 8);
      this.ctx.fillStyle = "#B71C1C";
      this.ctx.fillRect(156, 74, 4, 8);
      this.ctx.fillStyle = "#FFD700";
      this.ctx.font = '16px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText("BATTLE CITY", 128, 104);
      if (this.hasSavedProgress) {
        this.ctx.fillStyle = "#FFF";
        this.ctx.font = '8px "Press Start 2P", monospace';
        if (this.continueSelected) {
          this.ctx.fillStyle = "#FFD700";
          this.ctx.fillText("1:NEW GAME", 96, 152);
          if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillStyle = "#FFF";
            this.ctx.fillText("2:CONTINUE", 160, 152);
          }
        } else {
          if (Math.floor(this.frame / 30) % 2 === 0) {
            this.ctx.fillStyle = "#FFF";
            this.ctx.fillText("1:NEW GAME", 96, 152);
          }
          this.ctx.fillStyle = "#FFD700";
          this.ctx.fillText("2:CONTINUE", 160, 152);
        }
      } else {
        if (Math.floor(this.frame / 30) % 2 === 0) {
          this.ctx.fillStyle = "#FFF";
          this.ctx.font = '10px "Press Start 2P", monospace';
          this.ctx.fillText("PRESS ENTER", 128, 152);
        }
      }
      this.ctx.fillStyle = "#888";
      this.ctx.font = '8px "Press Start 2P", monospace';
      this.ctx.fillText("\xA9 1985 NAMCO", 128, 200);
    }
    renderRoundStart() {
      this.renderGame();
      this.ctx.fillStyle = "rgba(0,0,0,0.8)";
      this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
      this.ctx.fillStyle = "#FFD700";
      this.ctx.font = '14px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText(`ROUND ${this.round}`, 128, 110);
      this.ctx.fillStyle = "#FFF";
      this.ctx.font = '10px "Press Start 2P", monospace';
      this.ctx.fillText("GET READY", 128, 140);
    }
    renderGame() {
      this.ctx.save();
      const HUD_HEIGHT = 16;
      this.ctx.beginPath();
      this.ctx.rect(0, HUD_HEIGHT, WIDTH, HEIGHT - HUD_HEIGHT);
      this.ctx.clip();
      for (let y = 0; y < GRID_H; y++) {
        for (let x = 0; x < GRID_W; x++) {
          const tile = this.map[y][x];
          const px = x * TILE;
          const py = y * TILE;
          switch (tile) {
            case T_BRICK:
              this.renderBrickWithSubBlocks(px, py, x, y);
              break;
            case T_STEEL:
              this.renderSteel(px, py);
              break;
            case T_WATER:
              this.renderWater(px, py);
              break;
            case T_FOREST:
              this.renderForest(px, py);
              break;
            case T_ICE:
              this.renderIce(px, py);
              break;
            case T_BASE:
              this.renderBase(px, py);
              break;
          }
        }
      }
      for (const p of this.powerups) {
        this.renderPowerup(p);
      }
      for (const e of this.enemies) {
        this.renderEnemy(e);
      }
      if (this.player && this.player.alive) {
        this.renderPlayer();
      }
      for (const b of this.playerBullets) {
        if (this.spriteManager && this.spriteManager.loaded) {
          this.spriteManager.drawBullet(b.x, b.y, true);
        } else {
          this.ctx.shadowColor = "#00FFFF";
          this.ctx.shadowBlur = 6;
          this.ctx.fillStyle = "rgba(0, 255, 255, 0.5)";
          if (b.dir === DIR_UP) this.ctx.fillRect(b.x - 2, b.y + 2, 4, 4);
          else if (b.dir === DIR_DOWN) this.ctx.fillRect(b.x - 2, b.y - 6, 4, 4);
          else if (b.dir === DIR_LEFT) this.ctx.fillRect(b.x + 2, b.y - 2, 4, 4);
          else this.ctx.fillRect(b.x - 6, b.y - 2, 4, 4);
          this.ctx.fillStyle = "#FFEB3B";
          this.ctx.fillRect(b.x - 2, b.y - 2, 4, 4);
          this.ctx.shadowBlur = 0;
        }
      }
      for (const b of this.enemyBullets) {
        if (this.spriteManager && this.spriteManager.loaded) {
          this.spriteManager.drawBullet(b.x, b.y, false);
        } else {
          this.ctx.shadowColor = "#FF0000";
          this.ctx.shadowBlur = 6;
          this.ctx.fillStyle = "rgba(255, 0, 0, 0.5)";
          if (b.dir === DIR_UP) this.ctx.fillRect(b.x - 2, b.y + 2, 4, 4);
          else if (b.dir === DIR_DOWN) this.ctx.fillRect(b.x - 2, b.y - 6, 4, 4);
          else if (b.dir === DIR_LEFT) this.ctx.fillRect(b.x + 2, b.y - 2, 4, 4);
          else this.ctx.fillRect(b.x - 6, b.y - 2, 4, 4);
          this.ctx.fillStyle = "#FFF";
          this.ctx.fillRect(b.x - 2, b.y - 2, 4, 4);
          this.ctx.shadowBlur = 0;
        }
      }
      for (const exp of this.explosions) {
        this.renderExplosion(exp);
      }
      if (this.screenFlash > 0) {
        this.ctx.fillStyle = `rgba(255, 255, 255, ${this.screenFlash / 6 * 0.5})`;
        this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
        this.screenFlash--;
      }
      this.ctx.restore();
      this.renderHUD();
    }
    /**
     * 渲染原版FC风格HUD（画在游戏画面上方）
     * 第一行显示：SCORE | HI | ROUND
     */
    renderHUD() {
      this.ctx.fillStyle = "rgba(0, 0, 0, 0.6)";
      this.ctx.fillRect(0, 0, WIDTH, 16);
      const hudY = 10;
      this.ctx.fillStyle = "#FFF";
      this.ctx.font = '8px "Press Start 2P", monospace';
      this.ctx.textAlign = "left";
      this.ctx.fillText(`SCORE ${this.score}`, 8, hudY);
      this.ctx.textAlign = "left";
      this.ctx.fillText(`HI ${this.hiScore}`, 100, hudY);
      this.ctx.textAlign = "left";
      this.ctx.fillText(`ROUND ${this.round}`, 180, hudY);
      const livesY = hudY + 14;
      for (let i = 0; i < this.lives; i++) {
        const iconX = 8 + i * 12;
        this.ctx.fillStyle = "#FFD700";
        this.ctx.fillRect(iconX, livesY - 6, 8, 8);
      }
      this.ctx.textAlign = "right";
      const enemyLeft = this.totalEnemies - this.enemiesKilled;
      this.ctx.fillText(`ENEMY ${enemyLeft}`, 248, livesY);
    }
    // ========== Sprite绘制方法 ==========
    drawTileSprite(x, y, type) {
      if (!this.spriteManager || !this.spriteManager.loaded) {
        switch (type) {
          case T_BRICK:
            this._drawBrickFallback(x, y);
            break;
          case T_STEEL:
            this._drawSteelFallback(x, y);
            break;
          case T_WATER:
            this._drawWaterFallback(x, y);
            break;
          case T_FOREST:
            this._drawForestFallback(x, y);
            break;
          case T_ICE:
            this._drawIceFallback(x, y);
            break;
          case T_BASE:
            this._drawBaseFallback(x, y);
            break;
        }
        return;
      }
      const map = {
        [T_BRICK]: "brick",
        [T_STEEL]: "steel",
        [T_WATER]: Math.floor(this.frame / 15) % 2 === 0 ? "water1" : "water2",
        [T_FOREST]: "forest",
        [T_ICE]: "ice",
        [T_BASE]: this.baseSteel ? "baseSteel" : "base"
      };
      const key = map[type];
      if (key) this.spriteManager.drawTile(x, y, key);
    }
    renderBrick(x, y) {
      this.drawTileSprite(x, y, T_BRICK);
    }
    /**
     * 渲染砖墙（带8x8子块状态和闪烁效果）
     */
    renderBrickWithSubBlocks(x, y, tileX, tileY) {
      const brick = this.brickState[tileY][tileX];
      if (!brick) return;
      const positions = [
        { sx: 0, sy: 0 },
        // 左上
        { sx: 8, sy: 0 },
        // 右上
        { sx: 0, sy: 8 },
        // 左下
        { sx: 8, sy: 8 }
        // 右下
      ];
      for (let i = 0; i < 4; i++) {
        if (brick[i] === 0) continue;
        const pos = positions[i];
        const subX = x + pos.sx;
        const subY = y + pos.sy;
        if (brick[i] === 2) {
          this.ctx.fillStyle = "#FFF";
          this.ctx.fillRect(subX, subY, 8, 8);
        } else {
          if (this.spriteManager && this.spriteManager.loaded) {
            this.spriteManager.drawBrickSubBlock(subX, subY, i);
          } else {
            this._drawBrickSubBlockFallback(subX, subY, i);
          }
        }
      }
    }
    _drawBrickSubBlockFallback(x, y, subIdx) {
      this.ctx.fillStyle = "#CC6633";
      this.ctx.fillRect(x, y, 8, 8);
      this.ctx.fillStyle = "#A0522D";
      if (subIdx === 0 || subIdx === 2) {
        this.ctx.fillRect(x + 1, y + 1, 3, 3);
        this.ctx.fillRect(x + 5, y + 5, 2, 2);
      } else {
        this.ctx.fillRect(x + 4, y + 1, 3, 3);
        this.ctx.fillRect(x + 1, y + 5, 2, 2);
      }
      this.ctx.fillStyle = "#5D3A1A";
      if (subIdx === 0 || subIdx === 1) {
        this.ctx.fillRect(x, y + 7, 8, 1);
      }
      if (subIdx === 0 || subIdx === 2) {
        this.ctx.fillRect(x + 7, y, 1, 8);
      }
    }
    renderSteel(x, y) {
      this.drawTileSprite(x, y, T_STEEL);
    }
    renderWater(x, y) {
      this.drawTileSprite(x, y, T_WATER);
    }
    renderForest(x, y) {
      this.drawTileSprite(x, y, T_FOREST);
    }
    renderIce(x, y) {
      this.drawTileSprite(x, y, T_ICE);
    }
    renderBase(x, y) {
      this.drawTileSprite(x, y, T_BASE);
    }
    renderPowerup(p) {
      const powerupIndex = { star: 0, bomb: 1, clock: 2, helmet: 3, shovel: 4, tank: 5 };
      const idx = powerupIndex[p.type];
      if (this.spriteManager && this.spriteManager.loaded && idx !== void 0) {
        this.spriteManager.drawPowerup(p.x, p.y, idx, this.frame);
      } else {
        const colors = { star: "#FFD700", bomb: "#333", clock: "#00BFFF", helmet: "#808080", shovel: "#8B4513", tank: "#4CAF50" };
        this.ctx.fillStyle = colors[p.type] || "#FFF";
        this.ctx.fillRect(p.x, p.y, 16, 16);
      }
      if (Math.floor(this.frame / 10) % 2 === 0) {
        this.ctx.fillStyle = "rgba(255,255,255,0.4)";
        this.ctx.fillRect(p.x, p.y, 16, 16);
      }
    }
    renderPlayer() {
      const p = this.player;
      const x = Math.floor(p.x);
      const y = Math.floor(p.y);
      if (this.playerInvincible && Math.floor(this.frame / 5) % 2 === 0) return;
      if (this.spriteManager && this.spriteManager.loaded) {
        this.spriteManager.drawPlayerTank(x, y, p.dir, Math.floor(this.frame / 8) % 2);
      } else {
        const isMoving = p.lastX !== p.x || p.lastY !== p.y;
        const shake = isMoving ? this.frame % 4 === 1 ? -1 : this.frame % 4 === 3 ? 1 : 0 : 0;
        this._drawPlayerFallback(x, y + shake, p.dir);
      }
    }
    renderEnemy(e) {
      const x = Math.floor(e.x);
      const y = Math.floor(e.y);
      const isFlashing = e.isRedFlash && Math.floor(this.frame / 8) % 2 === 0;
      const shake = e.actuallyMoved ? this.frame % 4 === 1 ? -1 : this.frame % 4 === 3 ? 1 : 0 : 0;
      if (this.spriteManager && this.spriteManager.loaded) {
        this.spriteManager.drawEnemyTank(x, y, e.type, e.dir, Math.floor(this.frame / 8) % 2, isFlashing);
      } else {
        this._drawEnemyFallback(x, y + shake, e.type, e.dir, isFlashing);
      }
    }
    // ========== Fallback 绘制（当sprite未加载时） ==========
    _drawBrickFallback(x, y) {
      this.ctx.fillStyle = "#CC6633";
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = "#A0522D";
      this.ctx.fillRect(x + 1, y + 1, 6, 6);
      this.ctx.fillRect(x + 9, y + 9, 6, 6);
      this.ctx.fillStyle = "#5D3A1A";
      this.ctx.fillRect(x + 8, y, 1, TILE);
      this.ctx.fillRect(x, y + 8, TILE, 1);
    }
    _drawSteelFallback(x, y) {
      this.ctx.shadowColor = "#FFFFFF";
      this.ctx.shadowBlur = 4;
      this.ctx.fillStyle = "#888888";
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = "#AAAAAA";
      this.ctx.fillRect(x + 2, y + 2, 5, 5);
      this.ctx.fillRect(x + 9, y + 9, 5, 5);
      this.ctx.fillStyle = "#CCCCCC";
      this.ctx.fillRect(x + 3, y + 3, 2, 2);
      this.ctx.fillRect(x + 10, y + 10, 2, 2);
      this.ctx.shadowBlur = 0;
    }
    _drawWaterFallback(x, y) {
      this.ctx.fillStyle = "#1E90FF";
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = "#4169E1";
      const offset = Math.sin(this.frame * 0.1 + x * 0.1) * 2;
      this.ctx.fillRect(x + 3, y + 5 + offset, 8, 2);
      this.ctx.fillRect(x + 6, y + 10 + offset, 8, 2);
    }
    _drawForestFallback(x, y) {
      this.ctx.fillStyle = "#228B22";
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = "#32CD32";
      this.ctx.fillRect(x + 3, y + 8, 2, 8);
      this.ctx.fillRect(x + 7, y + 6, 2, 10);
      this.ctx.fillRect(x + 11, y + 8, 2, 8);
    }
    _drawIceFallback(x, y) {
      this.ctx.fillStyle = "#E0FFFF";
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = "#FFF";
      this.ctx.fillRect(x + 2, y + 2, 4, 4);
      this.ctx.fillRect(x + 10, y + 10, 4, 4);
    }
    _drawBaseFallback(x, y) {
      if (!this.baseAlive) return;
      if (this.baseSteel) {
        this._drawSteelFallback(x, y);
        return;
      }
      const pulse = 5 + Math.sin(this.frame * 0.1) * 5;
      this.ctx.shadowColor = "#FFD700";
      this.ctx.shadowBlur = pulse;
      this.ctx.fillStyle = "#CC6633";
      this.ctx.fillRect(x, y, TILE, TILE);
      this.ctx.fillStyle = "#FFF";
      this.ctx.fillRect(x + 2, y + 2, 12, 12);
      this.ctx.fillStyle = "#000";
      this.ctx.fillRect(x + 3, y + 3, 10, 10);
      this.ctx.fillStyle = "#FFF";
      this.ctx.fillRect(x + 4, y + 4, 8, 8);
      this.ctx.fillStyle = "#FFD700";
      this.ctx.fillRect(x + 7, y - 2, 2, 6);
      this.ctx.fillStyle = "#FF0000";
      this.ctx.fillRect(x + 9, y - 2, 5, 4);
      this.ctx.shadowBlur = 0;
    }
    _drawPlayerFallback(x, y, dir) {
      this.ctx.shadowColor = "#FFD700";
      this.ctx.shadowBlur = 8;
      this.ctx.fillStyle = "#FFD700";
      if (dir === DIR_UP) {
        this.ctx.fillRect(x + 2, y + 2, 12, 12);
        this.ctx.fillStyle = "#DAA520";
        this.ctx.fillRect(x, y + 2, 3, 12);
        this.ctx.fillRect(x + 13, y + 2, 3, 12);
        this.ctx.fillStyle = "#B8860B";
        this.ctx.fillRect(x + 6, y - 4, 4, 8);
      } else if (dir === DIR_DOWN) {
        this.ctx.fillRect(x + 2, y + 2, 12, 12);
        this.ctx.fillStyle = "#DAA520";
        this.ctx.fillRect(x, y + 2, 3, 12);
        this.ctx.fillRect(x + 13, y + 2, 3, 12);
        this.ctx.fillStyle = "#B8860B";
        this.ctx.fillRect(x + 6, y + 12, 4, 8);
      } else if (dir === DIR_LEFT) {
        this.ctx.fillRect(x + 2, y + 2, 12, 12);
        this.ctx.fillStyle = "#DAA520";
        this.ctx.fillRect(x + 2, y, 12, 3);
        this.ctx.fillRect(x + 2, y + 13, 12, 3);
        this.ctx.fillStyle = "#B8860B";
        this.ctx.fillRect(x - 4, y + 6, 8, 4);
      } else {
        this.ctx.fillRect(x + 2, y + 2, 12, 12);
        this.ctx.fillStyle = "#DAA520";
        this.ctx.fillRect(x + 2, y, 12, 3);
        this.ctx.fillRect(x + 2, y + 13, 12, 3);
        this.ctx.fillStyle = "#B8860B";
        this.ctx.fillRect(x + 12, y + 6, 8, 4);
      }
      this.ctx.shadowBlur = 0;
    }
    _drawEnemyFallback(x, y, type, dir, isFlashing) {
      const colors = ["#808080", "#00BFFF", "#32CD32", "#4169E1", "#FF0000"];
      const glowColors = ["#808080", "#00BFFF", "#32CD32", "#4169E1", "#FF0000"];
      let color = colors[type] || "#808080";
      if (isFlashing) color = "#FF0000";
      this.ctx.shadowColor = glowColors[type] || "#808080";
      this.ctx.shadowBlur = 6;
      this.ctx.fillStyle = color;
      this.ctx.fillRect(x + 2, y + 2, 12, 12);
      this.ctx.fillStyle = "#333";
      this.ctx.fillRect(x, y + 2, 3, 12);
      this.ctx.fillRect(x + 13, y + 2, 3, 12);
      if (dir === DIR_UP) this.ctx.fillRect(x + 6, y - 4, 4, 10);
      else if (dir === DIR_DOWN) this.ctx.fillRect(x + 6, y + 10, 4, 10);
      else if (dir === DIR_LEFT) this.ctx.fillRect(x - 4, y + 6, 10, 4);
      else this.ctx.fillRect(x + 10, y + 6, 10, 4);
      this.ctx.shadowBlur = 0;
    }
    renderExplosion(exp) {
      if (this.spriteManager && this.spriteManager.loaded) {
        this.spriteManager.drawExplosion(exp.x, exp.y, exp.frame, exp.type);
        return;
      }
      const isBase = exp.type === "base";
      const maxFrames = isBase ? 30 : 20;
      const scale = isBase ? 2 : 1;
      const t = exp.frame;
      if (t < 3) {
        const size = 6 * scale * (t === 0 ? 1 : 0.5 + t * 0.2);
        this.ctx.fillStyle = "#FFF";
        this.ctx.fillRect(exp.x - size / 2, exp.y - size / 2, size, size);
        for (let i = 0; i < 4; i++) {
          const angle = (i * 90 + t * 30) * Math.PI / 180;
          const dist = t * 3 * scale;
          const px = exp.x + Math.cos(angle) * dist;
          const py = exp.y + Math.sin(angle) * dist;
          this.ctx.fillRect(px - 2, py - 2, 4, 4);
        }
      } else if (t < 10) {
        const size = (t - 3) * 3 * scale;
        this.ctx.fillStyle = "#FFA500";
        this.ctx.fillRect(exp.x - size / 2, exp.y - size / 2, size, size);
        for (let i = 0; i < 4; i++) {
          const angle = (i * 90 + 45) * Math.PI / 180;
          const dist = (t - 3) * 4 * scale;
          const px = exp.x + Math.cos(angle) * dist;
          const py = exp.y + Math.sin(angle) * dist;
          const pSize = Math.max(2, (10 - t) * scale);
          this.ctx.fillStyle = "#FFCC00";
          this.ctx.fillRect(px - pSize / 2, py - pSize / 2, pSize, pSize);
        }
      } else if (t < 16) {
        const size = (16 - t) * 3 * scale;
        this.ctx.fillStyle = "#FF4500";
        this.ctx.fillRect(exp.x - size / 2, exp.y - size / 2, size, size);
        for (let i = 0; i < 4; i++) {
          const angle = (i * 90 + 45) * Math.PI / 180;
          const dist = (t - 3) * 4 * scale;
          const px = exp.x + Math.cos(angle) * dist;
          const py = exp.y + Math.sin(angle) * dist;
          const alpha = (16 - t) / 5;
          this.ctx.fillStyle = `rgba(255, 69, 0, ${alpha})`;
          const pSize = Math.max(2, (16 - t) * scale);
          this.ctx.fillRect(px - pSize / 2, py - pSize / 2, pSize, pSize);
        }
      } else if (t < maxFrames) {
        const alpha = Math.max(0, (maxFrames - t) / (maxFrames - 16));
        const size = (isBase ? 24 : 16) * alpha * scale;
        this.ctx.fillStyle = `rgba(100, 100, 100, ${alpha * 0.5})`;
        this.ctx.beginPath();
        this.ctx.arc(exp.x, exp.y, size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      }
    }
    renderPause() {
      this.ctx.fillStyle = "rgba(0,0,0,0.5)";
      this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
      this.ctx.fillStyle = "#FFF";
      this.ctx.font = '12px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText("PAUSED", 128, 120);
    }
    renderClear() {
      this.ctx.fillStyle = "rgba(0,0,0,0.85)";
      this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
      this.ctx.fillStyle = "#4CAF50";
      this.ctx.font = '12px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText("STAGE CLEAR", 128, 100);
      this.ctx.fillStyle = "#FFF";
      this.ctx.font = '10px "Press Start 2P", monospace';
      this.ctx.fillText(`SCORE ${this.score}`, 128, 140);
      if (Math.floor(this.frame / 30) % 2 === 0) {
        this.ctx.fillText("PRESS ENTER", 128, 180);
      }
    }
    renderGameOver() {
      this.ctx.fillStyle = "rgba(0,0,0,0.85)";
      this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
      this.ctx.fillStyle = "#F44336";
      this.ctx.font = '14px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText("GAME OVER", 128, 100);
      this.ctx.fillStyle = "#FFF";
      this.ctx.font = '10px "Press Start 2P", monospace';
      this.ctx.fillText(`SCORE ${this.score}`, 128, 140);
      if (Math.floor(this.frame / 30) % 2 === 0) {
        this.ctx.fillText("PRESS ENTER", 128, 180);
      }
    }
  };

  // src/renderer/Renderer.js
  var Renderer = class {
    constructor(canvas, spriteManager) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.spriteManager = spriteManager;
    }
  };

  // src/renderer/SpriteManager.js
  var SpriteManager = class {
    constructor(ctx) {
      this.ctx = ctx;
      this.sprites = {};
      this.loaded = false;
    }
    async load() {
      const loadImage = (src) => new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          console.log("Sprite loaded:", src);
          resolve(img);
        };
        img.onerror = (e) => {
          console.error("Sprite failed:", src, e);
          reject(e);
        };
        img.src = src;
      });
      try {
        console.log("Starting sprite load...");
        this.sprites.misc = await loadImage("./src/assets/Miscellaneous.png");
        this.sprites.ground = await loadImage("./src/assets/Ground.png");
        this.sprites.tanks = await loadImage("./src/assets/Tanks.png");
        this.sprites.general = await loadImage("./src/assets/General-Sprites.png");
        this.sprites.bullet = await loadImage("./src/assets/Bullet.png");
        console.log("All sprites loaded successfully");
        this.loaded = false;
      } catch (e) {
        console.warn("Sprite load failed, falling back to fillRect:", e);
        this.loaded = false;
      }
    }
    /**
     * 绘制地形砖块 (来自 Miscellaneous.png)
     * 分析结果: 行0=玩家坦克, 行1-4=敌人坦克, 行6-7=道具, 行8-11=爆炸, 行14-26=地形
     */
    drawTile(x, y, type) {
      if (!this.loaded) return false;
      const ctx = this.ctx;
      const T = 16;
      const miscLayout = {
        brick: [0, 14],
        // x=0, y=224
        steel: [1, 14],
        // x=16, y=224
        water1: [2, 14],
        // x=32, y=224
        water2: [2, 15],
        // x=32, y=240 (水动画帧2)
        forest: [3, 14],
        // x=48, y=224
        ice: [4, 14],
        // x=64, y=224
        base: [5, 14],
        // x=80, y=224
        baseSteel: [6, 14]
        // x=96, y=224
      };
      let src = null;
      if (this.sprites.misc) {
        const m = miscLayout[type];
        if (m) {
          src = { img: this.sprites.misc, sx: m[0] * T, sy: m[1] * T, w: T, h: T };
        }
      }
      if (src) {
        ctx.drawImage(src.img, src.sx, src.sy, src.w, src.h, x, y, T, T);
        return true;
      }
      return false;
    }
    /**
     * 绘制坦克
     * Tanks.png: 1024x512, 每坦克32x32, 排列成32列×16行
     * 按类型和方向查找sprite位置
     */
    drawTank(x, y, type, dir, frame = 0, isPlayer = false) {
      if (!this.loaded || !this.sprites.tanks) return false;
      const ctx = this.ctx;
      const T = 16;
      const TILE_LARGE = 32;
      let row = 0;
      if (!isPlayer) {
        row = 4 + type;
      }
      const col = type * 4 + dir % 4;
      ctx.drawImage(
        this.sprites.tanks,
        col * TILE_LARGE,
        row * TILE_LARGE,
        TILE_LARGE,
        TILE_LARGE,
        // 源区域(32x32)
        x,
        y,
        T,
        T
        // 目标区域(16x16, 缩放)
      );
      return true;
    }
    /**
     * 绘制玩家坦克 (来自 Miscellaneous.png)
     * 行0: 4方向坦克 (col0=左, col1=上, col2=右, col3=下)
     */
    drawPlayerTank(x, y, dir, frame = 0) {
      if (!this.loaded || !this.sprites.misc) return false;
      const ctx = this.ctx;
      const T = 16;
      const row = 0;
      const dirMap = [1, 2, 3, 0];
      const col = dirMap[dir];
      ctx.drawImage(this.sprites.misc, col * T, row * T, T, T, x, y, T, T);
      return true;
    }
    /**
     * 绘制敌人坦克 (来自 Miscellaneous.png)
     * 行1=Light灰, 行2=Speed蓝, 行3=Medium绿, 行4=Heavy深蓝
     * 每行4方向: col0=上, col1=右, col2=下, col3=左
     */
    drawEnemyTank(x, y, type, dir, frame = 0) {
      if (!this.loaded || !this.sprites.misc) return false;
      const ctx = this.ctx;
      const T = 16;
      const row = 1 + type;
      const dirMap = [0, 1, 2, 3];
      const col = dirMap[dir];
      ctx.drawImage(this.sprites.misc, col * T, row * T, T, T, x, y, T, T);
      return true;
    }
    /**
     * 绘制道具 (Miscellaneous.png 行6-7)
     * 0=⭐星星, 1=💣炸弹, 2=⏰时钟, 3=🛡️头盔, 4=⛏️铁锹, 5=🚀坦克
     */
    drawPowerup(x, y, type, frame = 0) {
      if (!this.loaded || !this.sprites.misc) return false;
      const ctx = this.ctx;
      const T = 16;
      const powerupLayout = [
        [6, 0],
        // star
        [6, 1],
        // bomb
        [6, 2],
        // clock
        [7, 0],
        // helmet
        [7, 1],
        // shovel
        [7, 2]
        // tank
      ];
      const layout = powerupLayout[type];
      if (!layout) return false;
      ctx.drawImage(
        this.sprites.misc,
        layout[1] * T,
        layout[0] * T,
        T,
        T,
        x,
        y,
        T,
        T
      );
      return true;
    }
    /**
     * 绘制子弹 (Bullet.png - 8x8)
     */
    drawBullet(x, y, isPlayer = true) {
      if (!this.loaded || !this.sprites.bullet) return false;
      const ctx = this.ctx;
      ctx.drawImage(
        this.sprites.bullet,
        0,
        0,
        8,
        8,
        x - 2,
        y - 2,
        4,
        4
      );
      return true;
    }
    /**
     * 绘制爆炸 (Miscellaneous.png 行8-12)
     */
    drawExplosion(x, y, frame = 0) {
      if (!this.loaded || !this.sprites.misc) return false;
      const ctx = this.ctx;
      const T = 16;
      const stage = Math.min(3, Math.floor(frame / 4));
      const row = 8 + stage;
      const col = 0;
      ctx.drawImage(
        this.sprites.misc,
        col * T,
        row * T,
        T,
        T,
        x - 8,
        y - 8,
        16,
        16
      );
      return true;
    }
    /**
     * 绘制基地/老鹰 (Miscellaneous.png 行14, col5-6)
     */
    drawBase(x, y, isSteel = false) {
      if (!this.loaded || !this.sprites.misc) return false;
      const ctx = this.ctx;
      const T = 16;
      const col = isSteel ? 6 : 5;
      ctx.drawImage(
        this.sprites.misc,
        col * T,
        14 * T,
        T,
        T,
        x,
        y,
        T,
        T
      );
      return true;
    }
  };

  // src/input/InputHandler.js
  var InputHandler = class {
    constructor() {
      this.keys = { up: false, down: false, left: false, right: false, shoot: false };
      this.prevShoot = false;
      document.addEventListener("keydown", (e) => {
        const k = e.key.toLowerCase();
        if (k === "w" || k === "arrowup") {
          this.keys.up = true;
          e.preventDefault();
        }
        if (k === "s" || k === "arrowdown") {
          this.keys.down = true;
          e.preventDefault();
        }
        if (k === "a" || k === "arrowleft") {
          this.keys.left = true;
          e.preventDefault();
        }
        if (k === "d" || k === "arrowright") {
          this.keys.right = true;
          e.preventDefault();
        }
        if (k === " ") {
          this.keys.shoot = true;
          e.preventDefault();
        }
      });
      document.addEventListener("keyup", (e) => {
        const k = e.key.toLowerCase();
        if (k === "w" || k === "arrowup") this.keys.up = false;
        if (k === "s" || k === "arrowdown") this.keys.down = false;
        if (k === "a" || k === "arrowleft") this.keys.left = false;
        if (k === "d" || k === "arrowright") this.keys.right = false;
        if (k === " ") {
          this.keys.shoot = false;
          this.prevShoot = false;
        }
      });
    }
    get() {
      const shoot = this.keys.shoot && !this.prevShoot;
      this.prevShoot = this.keys.shoot;
      return {
        up: this.keys.up,
        down: this.keys.down,
        left: this.keys.left,
        right: this.keys.right,
        shoot
      };
    }
  };

  // src/game/SoundManager.js
  var SoundManager = class {
    constructor() {
      this.ctx = null;
      this.enabled = true;
      this.masterVolume = 0.8;
      this.bgmTimer = null;
      this.bgmPlaying = false;
    }
    getCtx() {
      if (this.ctx) return this.ctx;
      if (!this.enabled) return null;
      try {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        this.ctx.resume && this.ctx.resume();
      } catch (e) {
        this.enabled = false;
        return null;
      }
      return this.ctx;
    }
    /**
     * 确保AudioContext已启动 (在用户交互后调用)
     */
    resumeAudio() {
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
    }
    /**
     * 停止BGM循环
     */
    stopBgm() {
      if (this.bgmTimer) {
        clearInterval(this.bgmTimer);
        this.bgmTimer = null;
      }
      this.bgmPlaying = false;
    }
    /**
     * 创建方波振荡器 (模拟2A03通道1/2)
     * 原版FC方波有4种占空比: 12.5%, 25%, 50%, 75%
     */
    createSquareOsc(freq, volume, duration) {
      const ctx = this.getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "square";
      osc.frequency.value = freq;
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(volume * this.masterVolume, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }
    /**
     * 创建三角波振荡器 (模拟2A03通道3)
     * 原版FC三角波较柔和，用于低频音效
     */
    createTriangleOsc(freq, volume, duration) {
      const ctx = this.getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(volume * this.masterVolume, now);
      gain.gain.linearRampToValueAtTime(1e-3, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration);
    }
    /**
     * 创建噪声振荡器 (模拟2A03通道4)
     * 用于爆炸、撞击等音效
     */
    createNoise(volume, duration) {
      const ctx = this.getCtx();
      if (!ctx) return;
      const bufferSize = ctx.sampleRate * duration;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = ctx.createBufferSource();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      noise.buffer = buffer;
      filter.type = "lowpass";
      filter.frequency.value = 8e3;
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(volume * this.masterVolume, now);
      gain.gain.exponentialRampToValueAtTime(1e-3, now + duration);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
    }
    /**
     * 播放射击音效 (原版FC: 600Hz方波→400Hz方波)
     * 模拟2A03通道1，50ms时长
     */
    playShoot() {
      const ctx = this.getCtx();
      if (!ctx) return;
      this.createSquareOsc(600, 0.3, 0.05);
      setTimeout(() => {
        this.createSquareOsc(400, 0.2, 0.03);
      }, 25);
    }
    /**
     * 播放爆炸音效 (原版FC: 噪声+低频衰减)
     * 模拟2A03通道4噪声，持续300ms
     */
    playExplosion() {
      const ctx = this.getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(200, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.4 * this.masterVolume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.3);
      this.createNoise(0.3, 0.25);
    }
    /**
     * 播放击中墙音效 (原版FC: 短促400Hz方波)
     */
    playHit() {
      this.createSquareOsc(400, 0.25, 0.03);
      setTimeout(() => this.createSquareOsc(300, 0.15, 0.02), 15);
    }
    /**
     * 播放玩家死亡音效 (原版FC: 下降音调)
     * 300Hz→100Hz持续500ms
     */
    playPlayerDeath() {
      const ctx = this.getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(300, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.25 * this.masterVolume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);
    }
    /**
     * 播放获得道具音效 (原版FC: 上升音阶)
     * C5→E5→G5→C6
     */
    playPowerup() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        setTimeout(() => {
          this.createSquareOsc(freq, 0.2, 0.08);
        }, i * 60);
      });
    }
    /**
     * 播放开始游戏音效 (原版FC: 上行音阶)
     * C4→E4→G4→C5 急促
     */
    playStart() {
      const notes = [261.63, 329.63, 392, 523.25];
      notes.forEach((freq, i) => {
        setTimeout(() => {
          this.createSquareOsc(freq, 0.25, 0.1);
        }, i * 100);
      });
      this.stopBgm();
      this.bgmTimer = setInterval(() => {
        notes.forEach((freq, i) => {
          setTimeout(() => {
            this.createSquareOsc(freq, 0.25, 0.1);
          }, i * 100);
        });
      }, 500);
      this.bgmPlaying = true;
    }
    /**
     * 播放关卡开始音效 (原版FC)
     * A4→C5→E5 渐强
     */
    playRound() {
      this.createSquareOsc(440, 0.2, 0.2);
      setTimeout(() => this.createSquareOsc(523.25, 0.2, 0.2), 200);
      setTimeout(() => this.createSquareOsc(659.25, 0.25, 0.3), 400);
    }
    /**
     * 播放关卡完成音效 (原版FC: 上行音阶)
     * C5→D5→E5→F5→G5→A5→B5→C6
     */
    playClear() {
      const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880, 987.77, 1046.5];
      notes.forEach((freq, i) => {
        setTimeout(() => {
          this.createSquareOsc(freq, 0.2, 0.12);
        }, i * 80);
      });
      this.stopBgm();
      this.bgmTimer = setInterval(() => {
        notes.forEach((freq, i) => {
          setTimeout(() => {
            this.createSquareOsc(freq, 0.2, 0.12);
          }, i * 80);
        });
      }, 1100);
      this.bgmPlaying = true;
    }
    /**
     * 播放游戏结束音效 (原版FC: 下行音阶)
     * G4→F4→E4→C4 缓慢
     */
    playGameOver() {
      const notes = [392, 349.23, 329.63, 261.63];
      notes.forEach((freq, i) => {
        setTimeout(() => {
          this.createSquareOsc(freq, 0.2, 0.25);
        }, i * 250);
      });
      this.stopBgm();
      this.bgmTimer = setInterval(() => {
        notes.forEach((freq, i) => {
          setTimeout(() => {
            this.createSquareOsc(freq, 0.2, 0.25);
          }, i * 250);
        });
      }, 1200);
      this.bgmPlaying = true;
    }
    /**
     * 播放敌人射击音效 (原版FC: 简短高音)
     */
    playEnemyShoot() {
      this.createSquareOsc(800, 0.15, 0.02);
    }
    /**
     * 播放基地爆炸音效 (原版FC: 长爆炸)
     */
    playBaseExplosion() {
      const ctx = this.getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(150, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.8);
      gain.gain.setValueAtTime(0.5 * this.masterVolume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(1e-3, ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.8);
      this.createNoise(0.4, 0.6);
    }
    /**
     * 播放子弹碰撞钢铁墙 (原版FC: 高频弹跳)
     */
    playBulletHitSteel() {
      this.createSquareOsc(1200, 0.15, 0.01);
      setTimeout(() => this.createSquareOsc(1e3, 0.1, 0.01), 20);
    }
    /**
     * 播放敌人出现警告 (原版FC)
     */
    playEnemyWarning() {
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          this.createSquareOsc(200, 0.2, 0.05);
        }, i * 150);
      }
    }
  };

  // src/main.js
  document.addEventListener("DOMContentLoaded", async () => {
    const canvas = document.getElementById("gameCanvas");
    const ctx = canvas.getContext("2d");
    const spriteManager = new SpriteManager(ctx);
    await spriteManager.load();
    const renderer = new Renderer(canvas, spriteManager);
    const input = new InputHandler();
    const sound = new SoundManager();
    const game = new Game(canvas, renderer, input, sound);
    game.start();
  });
})();
