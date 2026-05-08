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
  var E_RED = 4;
  var ENEMY_DATA = [
    { hp: 1, speed: 1.5, score: 100, color: "#808080" },
    // E_LIGHT 原版FC速度1.5
    { hp: 1, speed: 2.5, score: 200, color: "#00BFFF" },
    // E_SPEED 原版FC速度2.5
    { hp: 2, speed: 1.5, score: 300, color: "#32CD32" },
    // E_MEDIUM 原版FC速度1.5
    { hp: 3, speed: 1, score: 400, color: "#4169E1" },
    // E_HEAVY 原版FC速度1.0
    { hp: 1, speed: 1.5, score: 100, color: "#FF0000" }
    // E_RED 原版FC速度1.5
  ];
  var SPAWN_POINTS = [
    { x: 0, y: 0 },
    { x: 12, y: 0 },
    { x: 0, y: 12 },
    { x: 12, y: 12 }
  ];
  var BASE_X = 6;
  var BASE_Y = 12;
  var PLAYER_SPAWN_X = 1;
  var PLAYER_SPAWN_Y = 12;
  var LEVELS = [
    // 第1关 - 经典布局（1985原版）
    // 修复：边界改为空地，基地加3x3砖墙保护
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
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=10 下方通道
      [0, 0, 1, 1, 1, 0, 0, 6, 0, 0, 1, 1, 0],
      // y=11 基地3x3砖墙保护
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0]
      // y=12 基地两侧砖墙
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
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      // y=4
      [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
      // y=5  中部砖墙
      [0, 0, 0, 0, 0, 1, 6, 1, 0, 0, 0, 0, 0],
      // y=6  基地在中央+3x3保护
      [0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0],
      // y=7
      [0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
      // y=8  中部砖墙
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
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      // y=3
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=4
      [0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0],
      // y=5  中央通道
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=6
      [0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0],
      // y=7  中央通道
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
      // y=8
      [0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0],
      // y=9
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
      this.player = null;
      this.enemies = [];
      this.playerBullets = [];
      this.enemyBullets = [];
      this.explosions = [];
      this.powerups = [];
      this.map = null;
      this.enemiesSpawned = 0;
      this.enemiesKilled = 0;
      this.totalEnemies = 20;
      this.enemiesPerWave = 4;
      this.waveInterval = 1800;
      this.spawnTimer = 0;
      this.lastWaveSpawned = 0;
      this.enemyBulletPool = [];
      this.maxEnemyBullets = 4;
      this.baseX = BASE_X;
      this.baseY = BASE_Y;
      this.baseAlive = true;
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
      this.shakeTimer = 0;
      this.shakeIntensity = 0;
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
        if (this.state === STATE.TITLE && (e.key === "Enter" || e.key === " ")) {
          this.startRound();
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
      const levelIndex = (this.round - 1) % LEVELS.length;
      this.map = JSON.parse(JSON.stringify(LEVELS[levelIndex]));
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
        spawnY: PLAYER_SPAWN_Y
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
      this.updateTimers();
      this.checkCollisions();
      this.checkWin();
      this.checkLose();
    }
    updatePlayer() {
      if (!this.player || !this.player.alive) return;
      const p = this.player;
      const input = this.input.get();
      let dx = 0, dy = 0;
      let newDir = p.dir;
      if (input.up) {
        dy = -2;
        newDir = DIR_UP;
      }
      if (input.down) {
        dy = 2;
        newDir = DIR_DOWN;
      }
      if (input.left) {
        dx = -2;
        newDir = DIR_LEFT;
      }
      if (input.right) {
        dx = 2;
        newDir = DIR_RIGHT;
      }
      if (dx !== 0 || dy !== 0) {
        p.dir = newDir;
        const newX = p.x + dx;
        const newY = p.y + dy;
        if (!this.collidesMap(newX, newY, 14, 14)) {
          p.x = Math.max(TILE, Math.min(newX, (GRID_W - 2) * TILE));
          p.y = Math.max(TILE, Math.min(newY, (GRID_H - 2) * TILE));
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
        const bx = p.x + 6 + DX[p.dir] * 12;
        const by = p.y + 6 + DY[p.dir] * 12;
        this.playerBullets.push({ x: bx, y: by, dir: p.dir, pierce: 0 });
      } else if (this.fireLevel === 1) {
        const bx = p.x + 6 + DX[p.dir] * 12;
        const by = p.y + 6 + DY[p.dir] * 12;
        this.playerBullets.push({ x: bx, y: by, dir: p.dir, pierce: 0 });
      } else if (this.fireLevel === 2) {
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
          this.playerBullets.push({ x: bx, y: by, dir: p.dir, pierce: 0 });
        }
      } else {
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
          this.playerBullets.push({ x: bx, y: by, dir: p.dir, pierce: 0 });
        }
      }
      this.fireCooldown = this.fireRate;
      this.sound.playShoot();
    }
    updatePlayerBullets() {
      for (let i = this.playerBullets.length - 1; i >= 0; i--) {
        const b = this.playerBullets[i];
        b.x += DX[b.dir] * 5;
        b.y += DY[b.dir] * 5;
        if (b.x < 0) {
          this.addExplosion(0, b.y, "boundary");
          this.playerBullets.splice(i, 1);
          continue;
        }
        if (b.x > WIDTH) {
          this.addExplosion(WIDTH, b.y, "boundary");
          this.playerBullets.splice(i, 1);
          continue;
        }
        if (b.y < 0) {
          this.addExplosion(b.x, 0, "boundary");
          this.playerBullets.splice(i, 1);
          continue;
        }
        if (b.y > HEIGHT) {
          this.addExplosion(b.x, HEIGHT, "boundary");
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
          this.map[ty][tx] = T_EMPTY;
          this.addExplosion(b.x, b.y, "debris");
          this.playerBullets.splice(i, 1);
          this.sound.playHit();
          continue;
        }
        if (tile === T_STEEL) {
          this.addExplosion(b.x, b.y, "ricochet");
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
        e.moveTimer++;
        const lookAhead = 24;
        const futureX = e.x + DX[e.dir] * lookAhead;
        const futureY = e.y + DY[e.dir] * lookAhead;
        const blocked = this.collidesMap(futureX, futureY, 14, 14);
        if (blocked || e.moveTimer > 60) {
          e.moveTimer = 0;
          const dirs = [0, 1, 2, 3].filter((d) => {
            const testX = e.x + DX[d] * 16;
            const testY = e.y + DY[d] * 16;
            return !this.collidesMap(testX, testY, 14, 14);
          });
          if (dirs.length > 0) {
            e.dir = dirs[Math.floor(Math.random() * dirs.length)];
          }
        }
        const speed = ENEMY_DATA[e.type].speed;
        const newX = e.x + DX[e.dir] * speed;
        const newY = e.y + DY[e.dir] * speed;
        if (!this.collidesMap(newX, newY, 14, 14)) {
          e.x = newX;
          e.y = newY;
        } else {
          const dirs = [0, 1, 2, 3].filter((d) => {
            const testX = e.x + DX[d] * 16;
            const testY = e.y + DY[d] * 16;
            return !this.collidesMap(testX, testY, 14, 14);
          });
          if (dirs.length > 0) {
            e.dir = dirs[Math.floor(Math.random() * dirs.length)];
          }
        }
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
          this.shakeTimer = 6;
          this.shakeIntensity = 2;
          this.score += ENEMY_DATA[e.type].score;
          this.enemies.splice(i, 1);
          this.enemiesKilled++;
          this.sound.playExplosion();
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
        x: bx,
        y: by,
        dir: e.dir
      });
      this.sound.playShoot();
    }
    updateEnemyBullets() {
      for (let i = this.enemyBullets.length - 1; i >= 0; i--) {
        const b = this.enemyBullets[i];
        b.x += DX[b.dir] * 2.5;
        b.y += DY[b.dir] * 2.5;
        if (b.x < 0) {
          this.addExplosion(0, b.y, "boundary");
          this.enemyBullets.splice(i, 1);
          continue;
        }
        if (b.x > WIDTH) {
          this.addExplosion(WIDTH, b.y, "boundary");
          this.enemyBullets.splice(i, 1);
          continue;
        }
        if (b.y < 0) {
          this.addExplosion(b.x, 0, "boundary");
          this.enemyBullets.splice(i, 1);
          continue;
        }
        if (b.y > HEIGHT) {
          this.addExplosion(b.x, HEIGHT, "boundary");
          this.enemyBullets.splice(i, 1);
          continue;
        }
        const tx = Math.floor(b.x / TILE);
        const ty = Math.floor(b.y / TILE);
        if (tx >= 0 && tx < GRID_W && ty >= 0 && ty < GRID_H) {
          const tile = this.map[ty][tx];
          if (tile === T_BRICK) {
            this.map[ty][tx] = T_EMPTY;
            this.addExplosion(b.x, b.y, "debris");
            this.enemyBullets.splice(i, 1);
            this.sound.playHit();
            continue;
          }
          if (tile === T_STEEL) {
            this.addExplosion(b.x, b.y, "ricochet");
            this.enemyBullets.splice(i, 1);
            this.sound.playHit();
            continue;
          }
          if (tile === T_WATER || tile === T_FOREST || tile === T_ICE) {
          } else if (tile === T_BASE && this.baseAlive) {
            if (!this.baseSteel) {
              this.baseAlive = false;
              this.map[ty][tx] = T_EMPTY;
              this.addExplosion(b.x, b.y);
              this.enemyBullets.splice(i, 1);
              if (this.sound && typeof this.sound.playExplosion === "function") {
                this.sound.playExplosion();
              }
              continue;
            }
          }
        }
        if (this.player && this.player.alive && !this.playerInvincible) {
          const prevX = b.x - DX[b.dir] * 2.5;
          const prevY = b.y - DY[b.dir] * 2.5;
          const hitboxX = this.player.x + 1;
          const hitboxY = this.player.y + 1;
          const hitboxW = 14;
          const hitboxH = 14;
          if (this.rectIntersectsLine(hitboxX, hitboxY, hitboxW, hitboxH, prevX, prevY, b.x, b.y)) {
            this.playerHit();
            this.enemyBullets.splice(i, 1);
          }
        }
      }
    }
    updateSpawns() {
      const wavesSpawned = Math.floor(this.enemiesSpawned / this.enemiesPerWave);
      if (wavesSpawned >= 5) return;
      if (this.enemies.length <= 2 && this.enemiesSpawned < this.totalEnemies) {
        this.spawnTimer++;
        if (this.spawnTimer >= this.waveInterval) {
          this.spawnTimer = 0;
          for (let i = 0; i < this.enemiesPerWave && this.enemiesSpawned < this.totalEnemies; i++) {
            const spawnIdx = this.enemiesSpawned % 4;
            const sp = SPAWN_POINTS[spawnIdx];
            const type = Math.floor(Math.random() * 5);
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
        const maxFrames = this.explosions[i].type === "hit" ? 20 : this.explosions[i].type === "boundary" ? 10 : 40;
        if (this.explosions[i].frame > maxFrames) {
          this.explosions.splice(i, 1);
        }
      }
      if (this.shakeTimer > 0) {
        this.shakeTimer--;
      }
    }
    spawnPowerup(x, y) {
      if (this.powerups.length > 0) return;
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
    /**
     * 矩形与线段相交检测 - 防止子弹高速穿过目标
     */
    rectIntersectsLine(rx, ry, rw, rh, x1, y1, x2, y2) {
      if (x1 >= rx && x1 <= rx + rw && y1 >= ry && y1 <= ry + rh) return true;
      if (x2 >= rx && x2 <= rx + rw && y2 >= ry && y2 <= ry + rh) return true;
      const edges = [
        [rx, ry, rx + rw, ry],
        // 上边
        [rx, ry + rh, rx + rw, ry + rh],
        // 下边
        [rx, ry, rx, ry + rh],
        // 左边
        [rx + rw, ry, rx + rw, ry + rh]
        // 右边
      ];
      for (const [ex1, ey1, ex2, ey2] of edges) {
        if (this.lineSegmentsIntersect(x1, y1, x2, y2, ex1, ey1, ex2, ey2)) {
          return true;
        }
      }
      return false;
    }
    lineSegmentsIntersect(x1, y1, x2, y2, x3, y3, x4, y4) {
      const d = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
      if (Math.abs(d) < 1e-4) return false;
      const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / d;
      const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / d;
      return t >= 0 && t <= 1 && u >= 0 && u <= 1;
    }
    checkCollisions() {
      for (let bi = this.playerBullets.length - 1; bi >= 0; bi--) {
        const b = this.playerBullets[bi];
        const prevX = b.x - DX[b.dir] * 5;
        const prevY = b.y - DY[b.dir] * 5;
        for (const e of this.enemies) {
          if (!e.alive) continue;
          const hitboxX = e.x + 1;
          const hitboxY = e.y + 1;
          const hitboxW = 14;
          const hitboxH = 14;
          if (this.rectIntersectsLine(hitboxX, hitboxY, hitboxW, hitboxH, prevX, prevY, b.x, b.y)) {
            this.addExplosion(b.x, b.y, "hit");
            this.shakeTimer = 4;
            this.shakeIntensity = 1;
            if (this.sound && typeof this.sound.playHit === "function") {
              this.sound.playHit();
            }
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
      this.sound.playPlayerDeath();
      this.fireLevel = 0;
      this.fireRate = 30;
      this.lives--;
      if (this.lives <= 0) {
        this.player.alive = false;
        this.state = STATE.GAME_OVER;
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
      if (this.explosions.length >= 10) {
        this.explosions.shift();
      }
      this.explosions.push({ x, y, frame: 0, type });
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
          localStorage.setItem("bc_hi", this.hiScore.toString());
        }
      }
    }
    render() {
      let offsetX = 0, offsetY = 0;
      if (this.shakeTimer > 0) {
        offsetX = Math.floor(Math.random() * (this.shakeIntensity * 2 + 1)) - this.shakeIntensity;
        offsetY = Math.floor(Math.random() * (this.shakeIntensity * 2 + 1)) - this.shakeIntensity;
      }
      this.ctx.fillStyle = "#000";
      this.ctx.fillRect(offsetX, offsetY, WIDTH, HEIGHT);
      this.ctx.save();
      if (this.shakeTimer > 0) {
        this.ctx.translate(offsetX, offsetY);
      }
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
      this.ctx.restore();
    }
    renderTitle() {
      const trackFrame = Math.floor(this.frame / 8) % 2;
      if (this.spriteManager && this.spriteManager.loaded) {
        this.spriteManager.drawPlayerTank(88, 64, DIR_RIGHT, trackFrame);
      } else {
        this._drawTitlePlayerTank(88, 64, trackFrame);
      }
      if (this.spriteManager && this.spriteManager.loaded) {
        this.spriteManager.drawEnemyTank(152, 64, E_LIGHT, DIR_LEFT, trackFrame);
      } else {
        this._drawTitleEnemyTank(152, 64, trackFrame);
      }
      const titleGrad = this.ctx.createLinearGradient(64, 88, 192, 128);
      titleGrad.addColorStop(0, "#ffffff");
      titleGrad.addColorStop(0.3, "#e0e0e0");
      titleGrad.addColorStop(0.5, "#ffffff");
      titleGrad.addColorStop(0.7, "#b0b0b0");
      titleGrad.addColorStop(1, "#808080");
      this.ctx.fillStyle = titleGrad;
      this.ctx.font = '18px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.shadowColor = "rgba(0,0,0,0.5)";
      this.ctx.shadowBlur = 4;
      this.ctx.fillText("BATTLE", 128, 104);
      this.ctx.fillText("CITY", 128, 122);
      this.ctx.shadowBlur = 0;
      this.ctx.fillStyle = "#666";
      this.ctx.font = '10px "Press Start 2P", monospace';
      this.ctx.fillText("1985", 128, 140);
      if (Math.floor(this.frame / 36) % 2 === 0) {
        this.ctx.fillStyle = "#888";
        this.ctx.font = '10px "Press Start 2P", monospace';
        this.ctx.fillText("PRESS SPACE TO START", 128, 160);
      }
      this.ctx.fillStyle = "#666";
      this.ctx.font = '8px "Press Start 2P", monospace';
      this.ctx.fillText("1 PLAYER", 128, 185);
      this.ctx.fillStyle = "#555";
      this.ctx.fillText("2 PLAYERS", 128, 200);
      this.ctx.fillStyle = "#444";
      this.ctx.font = '6px "Press Start 2P", monospace';
      this.ctx.fillText("\xA9 BANDAI 1985", 128, 225);
    }
    _drawTitlePlayerTank(x, y, frame) {
      const ctx = this.ctx;
      const darker = "#8b6914";
      ctx.fillStyle = darker;
      ctx.fillRect(x, y + 1, 3, 14);
      ctx.fillRect(x + 13, y + 1, 3, 14);
      const trackOffset = frame % 2 * 4;
      ctx.fillStyle = "#a07840";
      ctx.fillRect(x + 0.5, y + 3 + trackOffset, 2, 2);
      ctx.fillRect(x + 0.5, y + 8 + trackOffset, 2, 2);
      ctx.fillRect(x + 13.5, y + 3 + trackOffset, 2, 2);
      ctx.fillRect(x + 13.5, y + 8 + trackOffset, 2, 2);
      ctx.fillStyle = "#c19a6b";
      ctx.fillRect(x + 2, y + 2, 12, 12);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 2, y + 2, 12, 2);
      ctx.fillRect(x + 2, y + 12, 12, 2);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 4, y + 4, 8, 8);
      ctx.fillStyle = "#c19a6b";
      ctx.fillRect(x + 6, y - 2, 4, 8);
    }
    _drawTitleEnemyTank(x, y, frame) {
      const ctx = this.ctx;
      const darker = "#555555";
      ctx.fillStyle = darker;
      ctx.fillRect(x, y + 1, 3, 14);
      ctx.fillRect(x + 13, y + 1, 3, 14);
      const trackOffset = frame % 2 * 4;
      ctx.fillStyle = "#888888";
      ctx.fillRect(x + 0.5, y + 3 + trackOffset, 2, 2);
      ctx.fillRect(x + 0.5, y + 8 + trackOffset, 2, 2);
      ctx.fillRect(x + 13.5, y + 3 + trackOffset, 2, 2);
      ctx.fillRect(x + 13.5, y + 8 + trackOffset, 2, 2);
      ctx.fillStyle = "#888888";
      ctx.fillRect(x + 2, y + 2, 12, 12);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 2, y + 2, 12, 2);
      ctx.fillRect(x + 2, y + 12, 12, 2);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 4, y + 4, 8, 8);
      ctx.fillStyle = "#888888";
      ctx.fillRect(x + 6, y - 2, 4, 8);
    }
    renderRoundStart() {
      this.renderGame();
      this.ctx.fillStyle = "rgba(0,0,0,0.8)";
      this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
      this.ctx.fillStyle = "#FFD700";
      this.ctx.font = '14px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText(`ROUND ${this.round}`, 128, 80);
      const countdownNum = Math.ceil((180 - this.frame % 180) / 60);
      if (countdownNum > 0) {
        const pulse = 1 + Math.sin(this.frame * 0.15) * 0.1;
        this.ctx.save();
        this.ctx.translate(128, 145);
        this.ctx.scale(pulse, pulse);
        this.ctx.shadowColor = "rgba(255,255,255,0.5)";
        this.ctx.shadowBlur = 20;
        this.ctx.fillStyle = "#FFF";
        this.ctx.font = '48px "Press Start 2P", monospace';
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = "middle";
        this.ctx.fillText(countdownNum.toString(), 0, 0);
        this.ctx.shadowBlur = 0;
        this.ctx.restore();
      }
      this.ctx.fillStyle = "#666";
      this.ctx.font = '8px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText("GET READY", 128, 175);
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
              this.renderBrick(px, py);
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
          this._drawBulletFallback(b.x, b.y, "#ffff00");
        }
      }
      for (const b of this.enemyBullets) {
        if (this.spriteManager && this.spriteManager.loaded) {
          this.spriteManager.drawBullet(b.x, b.y, false);
        } else {
          this._drawBulletFallback(b.x, b.y, "#ffcc00");
        }
      }
      for (const exp of this.explosions) {
        this.renderExplosion(exp);
      }
      this.ctx.restore();
      this.renderHUD();
    }
    /**
     * 渲染HUD（画在游戏画面上方）
     * 按game-ui-elements.html设计: SCORE | HIGH | LV(关卡徽章) | LIVES
     */
    renderHUD() {
      const hudY = 8;
      this.ctx.fillStyle = "#FFF";
      this.ctx.font = '8px "Press Start 2P", monospace';
      this.ctx.textAlign = "left";
      this.ctx.fillText("SCORE", 8, hudY);
      this.ctx.fillStyle = "#ffcc00";
      this.ctx.fillText(`${this.score}`, 8, hudY + 12);
      this.ctx.fillStyle = "#FFF";
      this.ctx.textAlign = "center";
      this.ctx.fillText("HIGH", 104, hudY);
      this.ctx.fillText(`${this.hiScore}`, 104, hudY + 12);
      this.ctx.textAlign = "right";
      this.ctx.fillStyle = "#666";
      this.ctx.fillText("LV", 200, hudY);
      const badgeX = 205;
      const badgeY = hudY - 8;
      const badgeW = 50;
      const badgeH = 18;
      const badgeGrad = this.ctx.createLinearGradient(badgeX, badgeY, badgeX, badgeY + badgeH);
      badgeGrad.addColorStop(0, "#2a4a2a");
      badgeGrad.addColorStop(1, "#1a3a1a");
      this.ctx.fillStyle = badgeGrad;
      this.ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
      this.ctx.strokeStyle = "#4a8a4a";
      this.ctx.lineWidth = 1;
      this.ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);
      this.ctx.fillStyle = "#8f8";
      this.ctx.shadowColor = "#8f8";
      this.ctx.shadowBlur = 5;
      this.ctx.font = '8px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText(`STAGE ${this.round}`, badgeX + badgeW / 2, badgeY + 13);
      this.ctx.shadowBlur = 0;
      const livesY = hudY + 24;
      this.ctx.textAlign = "left";
      this.ctx.fillStyle = "#FFF";
      this.ctx.fillText("LIVES", 8, livesY);
      for (let i = 0; i < this.lives; i++) {
        const iconX = 50 + i * 22;
        this._drawLifeIcon(iconX, livesY - 14);
      }
    }
    _drawLifeIcon(x, y) {
      const ctx = this.ctx;
      const darker = "#8b6914";
      ctx.fillStyle = darker;
      ctx.fillRect(x, y + 2, 3, 16);
      ctx.fillRect(x + 17, y + 2, 3, 16);
      ctx.fillStyle = "#a07840";
      ctx.fillRect(x + 0.5, y + 4, 2, 2);
      ctx.fillRect(x + 0.5, y + 9, 2, 2);
      ctx.fillRect(x + 0.5, y + 14, 2, 2);
      ctx.fillRect(x + 17.5, y + 4, 2, 2);
      ctx.fillRect(x + 17.5, y + 9, 2, 2);
      ctx.fillRect(x + 17.5, y + 14, 2, 2);
      ctx.fillStyle = "#c19a6b";
      ctx.fillRect(x + 2, y + 3, 16, 14);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 2, y + 3, 16, 2);
      ctx.fillRect(x + 2, y + 15, 16, 2);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 6, y + 5, 8, 10);
      ctx.fillStyle = "#c19a6b";
      ctx.fillRect(x + 8, y - 3, 4, 10);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 8, y - 3, 4, 1);
      ctx.fillRect(x + 8, y + 4, 4, 1);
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
        this._drawPowerupFallback(p.x, p.y, p.type);
      }
      if (Math.floor(this.frame / 10) % 2 === 0) {
        this.ctx.fillStyle = "rgba(255,255,255,0.4)";
        this.ctx.fillRect(p.x, p.y, 16, 16);
      }
    }
    _drawPowerupFallback(x, y, type) {
      const ctx = this.ctx;
      const cx = x + 8, cy = y + 8;
      switch (type) {
        case "star":
          ctx.fillStyle = "#ffcc00";
          ctx.shadowColor = "#ffcc00";
          ctx.shadowBlur = 6;
          ctx.beginPath();
          for (let i = 0; i < 5; i++) {
            const angle = (i * 72 - 90) * Math.PI / 180;
            const r = i % 2 === 0 ? 6 : 3;
            const px = cx + Math.cos(angle) * r;
            const py = cy + Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.fill();
          break;
        case "bomb":
          ctx.fillStyle = "#333";
          ctx.shadowColor = "#ff6600";
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(cx, cy + 1, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#ffcc00";
          ctx.fillRect(cx - 1, cy - 6, 2, 5);
          ctx.fillStyle = "#ff6600";
          ctx.beginPath();
          ctx.arc(cx, cy - 6, 2, 0, Math.PI * 2);
          ctx.fill();
          break;
        case "clock":
          ctx.fillStyle = "#fff";
          ctx.shadowColor = "#00d4ff";
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(cx, cy, 7, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#333";
          ctx.beginPath();
          ctx.arc(cx, cy, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "#fff";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx, cy - 3);
          ctx.stroke();
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + 3, cy);
          ctx.stroke();
          break;
        case "helmet":
          ctx.fillStyle = "#ffcc00";
          ctx.shadowColor = "#ffcc00";
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(cx, cy + 1, 6, Math.PI, 0, false);
          ctx.fill();
          ctx.fillRect(cx - 6, cy + 1, 12, 3);
          break;
        case "shovel":
          ctx.fillStyle = "#8b4513";
          ctx.shadowColor = "#8b4513";
          ctx.shadowBlur = 3;
          ctx.fillRect(cx - 1, cy - 6, 2, 10);
          ctx.fillStyle = "#666";
          ctx.fillRect(cx - 5, cy + 2, 10, 4);
          break;
        case "tank":
          ctx.fillStyle = "#32CD32";
          ctx.shadowColor = "#32CD32";
          ctx.shadowBlur = 6;
          ctx.fillRect(cx - 4, cy - 2, 8, 6);
          ctx.fillRect(cx - 1, cy - 6, 2, 5);
          ctx.fillStyle = "#228B22";
          ctx.fillRect(cx - 5, cy - 1, 3, 4);
          ctx.fillRect(cx + 2, cy - 1, 3, 4);
          break;
      }
      ctx.shadowBlur = 0;
    }
    renderPlayer() {
      const p = this.player;
      const x = Math.floor(p.x);
      const y = Math.floor(p.y);
      if (this.playerInvincible && Math.floor(this.frame / 5) % 2 === 0) return;
      if (this.spriteManager && this.spriteManager.loaded) {
        this.spriteManager.drawPlayerTank(x, y, p.dir, Math.floor(this.frame / 8) % 2);
      } else {
        this._drawPlayerFallback(x, y, p.dir);
      }
    }
    renderEnemy(e) {
      const x = Math.floor(e.x);
      const y = Math.floor(e.y);
      if (this.spriteManager && this.spriteManager.loaded) {
        this.spriteManager.drawEnemyTank(x, y, e.type, e.dir, Math.floor(this.frame / 8) % 2);
      } else {
        this._drawEnemyFallback(x, y, e.type, e.dir);
      }
    }
    // ========== Fallback 绘制（当sprite未加载时） ==========
    _drawBrickFallback(x, y) {
      const ctx = this.ctx;
      const T = TILE;
      ctx.fillStyle = "#5c3a21";
      ctx.fillRect(x, y, T, T);
      const brickW = 7;
      const brickH = 7;
      const mortarW = 1;
      for (let row = 0; row < 2; row++) {
        const offset = row % 2 * (brickW / 2 + 0.5);
        for (let col = -1; col < 3; col++) {
          const bx = x + col * (brickW + mortarW) + offset;
          const by = y + row * (brickH + mortarW) + 1;
          if (bx < x || bx + brickW > x + T) continue;
          const gradient = ctx.createLinearGradient(bx, by, bx, by + brickH);
          gradient.addColorStop(0, "#6d4526");
          gradient.addColorStop(0.5, "#5c3a21");
          gradient.addColorStop(1, "#4a2f1a");
          ctx.fillStyle = gradient;
          ctx.fillRect(bx, by, brickW, brickH);
          ctx.fillStyle = "rgba(0,0,0,0.15)";
          ctx.fillRect(bx + 1, by + 2, brickW - 2, 1);
          ctx.fillStyle = "rgba(255,255,255,0.1)";
          ctx.fillRect(bx, by, brickW, 1);
          ctx.fillRect(bx, by, 1, brickH);
        }
      }
      ctx.fillStyle = "#2a1a0f";
      ctx.fillRect(x, y + 8, T, 1);
      ctx.fillRect(x + 7, y, 1, 8);
      ctx.fillRect(x, y, 1, 8);
      ctx.fillRect(x + 15, y, 1, 8);
      ctx.fillRect(x + 3, y + 9, 1, 7);
      ctx.fillRect(x + 11, y + 9, 1, 7);
      ctx.fillRect(x, y + 16, T, 1);
      ctx.fillStyle = "rgba(0,0,0,0.1)";
      for (let i = 0; i < 5; i++) {
        const wx = x + i * 3 % T;
        const wy = y + i * 5 % T;
        ctx.fillRect(wx, wy, 1, 1);
      }
    }
    _drawSteelFallback(x, y) {
      const ctx = this.ctx;
      const T = TILE;
      const bgGrad = ctx.createLinearGradient(x, y, x + T, y + T);
      bgGrad.addColorStop(0, "#3a3a3a");
      bgGrad.addColorStop(0.3, "#4a4a4a");
      bgGrad.addColorStop(0.5, "#5a5a5a");
      bgGrad.addColorStop(0.7, "#4a4a4a");
      bgGrad.addColorStop(1, "#3a3a3a");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(x, y, T, T);
      const plateW = 7;
      const plateH = 7;
      this._drawSteelPlateFallback(ctx, x + 1, y + 1, plateW, plateH);
      this._drawSteelPlateFallback(ctx, x + 8, y + 1, plateW, plateH);
      this._drawSteelPlateFallback(ctx, x + 1, y + 8, plateW, plateH);
      this._drawSteelPlateFallback(ctx, x + 8, y + 8, plateW, plateH);
      ctx.fillStyle = "#222";
      ctx.fillRect(x + 7.5, y, 1, T);
      ctx.fillRect(x, y + 7.5, T, 1);
    }
    _drawSteelPlateFallback(ctx, x, y, w, h) {
      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, "#707070");
      grad.addColorStop(0.3, "#808080");
      grad.addColorStop(0.5, "#606060");
      grad.addColorStop(0.7, "#505050");
      grad.addColorStop(1, "#404040");
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = "rgba(255,255,255,0.2)";
      ctx.fillRect(x, y, w, 1);
      ctx.fillRect(x, y, 1, h);
      ctx.fillStyle = "rgba(0,0,0,0.3)";
      ctx.fillRect(x, y + h - 1, w, 1);
      ctx.fillRect(x + w - 1, y, 1, h);
      ctx.fillStyle = "#888";
      ctx.beginPath();
      ctx.arc(x + 1.5, y + 1.5, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + w - 1.5, y + 1.5, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 1.5, y + h - 1.5, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + w - 1.5, y + h - 1.5, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.4)";
      ctx.beginPath();
      ctx.arc(x + 1, y + 1, 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    _drawWaterFallback(x, y) {
      const ctx = this.ctx;
      const T = TILE;
      const frame = this.frame;
      ctx.fillStyle = "#1a5f8a";
      ctx.fillRect(x, y, T, T);
      ctx.fillStyle = "rgba(30, 144, 255, 0.6)";
      ctx.beginPath();
      ctx.moveTo(x, y + 6);
      for (let wx = 0; wx <= T; wx += 2) {
        const wy = y + 6 + Math.sin((wx + frame * 2) * 0.3) * 2;
        ctx.lineTo(x + wx, wy);
      }
      ctx.lineTo(x + T, y + T);
      ctx.lineTo(x, y + T);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(0, 191, 255, 0.5)";
      ctx.beginPath();
      ctx.moveTo(x, y + 10);
      for (let wx = 0; wx <= T; wx += 2) {
        const wy = y + 10 + Math.sin((wx + frame * 1.5 + 10) * 0.35) * 1.5;
        ctx.lineTo(x + wx, wy);
      }
      ctx.lineTo(x + T, y + T);
      ctx.lineTo(x, y + T);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 4 + Math.sin(frame * 0.1) * 1);
      ctx.quadraticCurveTo(x + T / 2, y + 2 + Math.sin(frame * 0.1 + 1) * 1, x + T - 2, y + 4 + Math.sin(frame * 0.1 + 2) * 1);
      ctx.stroke();
    }
    _drawForestFallback(x, y) {
      const ctx = this.ctx;
      const T = TILE;
      const frame = this.frame;
      ctx.fillStyle = "#0d3d0d";
      ctx.fillRect(x, y, T, T);
      for (let layer = 0; layer < 3; layer++) {
        const alpha = 0.5 + layer * 0.2;
        ctx.fillStyle = `rgba(${20 + layer * 10}, ${80 + layer * 20}, ${20 + layer * 10}, ${alpha})`;
        for (let i = 0; i < 4; i++) {
          const baseX = 3 + i % 2 * 7 + Math.sin(i + frame * 0.02) * 1;
          const baseY = 4 + Math.floor(i / 2) * 6;
          const height = 6 + Math.sin(i * 0.7) * 2;
          const sway = Math.sin(frame * 0.03 + i * 0.5) * 1;
          ctx.beginPath();
          ctx.moveTo(baseX, baseY + height);
          ctx.quadraticCurveTo(baseX + sway, baseY + height / 2, baseX + sway * 1.5, baseY);
          ctx.quadraticCurveTo(baseX + sway, baseY + height / 2, baseX + 1, baseY + height);
          ctx.fill();
        }
      }
      ctx.fillStyle = "rgba(0, 50, 0, 0.3)";
      ctx.beginPath();
      ctx.arc(x + 4, y + 12, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 12, y + 6, 1, 0, Math.PI * 2);
      ctx.fill();
    }
    _drawIceFallback(x, y) {
      const ctx = this.ctx;
      const T = TILE;
      const frame = this.frame;
      const grad = ctx.createLinearGradient(x, y, x + T, y + T);
      grad.addColorStop(0, "#c0e8f8");
      grad.addColorStop(0.5, "#a0d0e0");
      grad.addColorStop(1, "#80c0d0");
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, T, T);
      ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
      ctx.lineWidth = 0.5;
      const cx = x + T / 2, cy = y + T / 2;
      for (let i = 0; i < 6; i++) {
        const angle = i / 6 * Math.PI * 2 + frame * 5e-3;
        const len = 5 + i % 2 * 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * len, cy + Math.sin(angle) * len);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
      ctx.beginPath();
      ctx.ellipse(x + 4, y + 4, 3, 1.5, -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      ctx.beginPath();
      ctx.ellipse(x + 12, y + 10, 2, 1, 0.3, 0, Math.PI * 2);
      ctx.fill();
      if (frame % 30 < 5) {
        ctx.fillStyle = `rgba(255, 255, 255, ${0.5 - frame % 30 * 0.1})`;
        ctx.beginPath();
        ctx.arc(x + 7 + Math.sin(frame * 0.2) * 2, y + 12, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    _drawBaseFallback(x, y) {
      if (!this.baseAlive) return;
      const ctx = this.ctx;
      const T = TILE;
      const frame = this.frame;
      if (this.baseSteel) {
        const metalGrad = ctx.createLinearGradient(x, y, x + T, y + T);
        metalGrad.addColorStop(0, "#707070");
        metalGrad.addColorStop(0.2, "#909090");
        metalGrad.addColorStop(0.4, "#808080");
        metalGrad.addColorStop(0.6, "#606060");
        metalGrad.addColorStop(0.8, "#707070");
        metalGrad.addColorStop(1, "#505050");
        ctx.fillStyle = metalGrad;
        ctx.beginPath();
        ctx.moveTo(x + T / 2, y + 1);
        ctx.lineTo(x + T - 1, y + T / 2);
        ctx.lineTo(x + T / 2, y + T - 1);
        ctx.lineTo(x + 1, y + T / 2);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#aaa";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x + T / 2, y + 1);
        ctx.lineTo(x + T - 1, y + T / 2);
        ctx.lineTo(x + T / 2, y + T - 1);
        ctx.stroke();
        ctx.strokeStyle = "#333";
        ctx.beginPath();
        ctx.moveTo(x + T / 2, y + 1);
        ctx.lineTo(x + 1, y + T / 2);
        ctx.lineTo(x + T / 2, y + T - 1);
        ctx.stroke();
        ctx.fillStyle = "#888";
        ctx.beginPath();
        ctx.arc(x + T / 2, y + T / 2, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#aaa";
        ctx.beginPath();
        ctx.arc(x + T / 2 - 0.5, y + T / 2 - 0.5, 1, 0, Math.PI * 2);
        ctx.fill();
        const corners = [[3, 3], [T - 3, 3], [3, T - 3], [T - 3, T - 3]];
        corners.forEach(([rx, ry]) => {
          ctx.fillStyle = "#777";
          ctx.beginPath();
          ctx.arc(x + rx, y + ry, 1.5, 0, Math.PI * 2);
          ctx.fill();
        });
      } else {
        const pulse = 1 + Math.sin(frame * 0.06) * 0.15;
        ctx.shadowColor = "#ff9900";
        ctx.shadowBlur = 4 * pulse;
        const goldGrad = ctx.createLinearGradient(x + 2, y + 2, x + T - 2, y + T - 2);
        goldGrad.addColorStop(0, "#ffe066");
        goldGrad.addColorStop(0.2, "#ffcc00");
        goldGrad.addColorStop(0.4, "#ffaa00");
        goldGrad.addColorStop(0.6, "#ff9900");
        goldGrad.addColorStop(1, "#cc6600");
        ctx.fillStyle = goldGrad;
        ctx.beginPath();
        ctx.moveTo(x + T / 2, y + 1);
        ctx.lineTo(x + T - 1, y + T / 2);
        ctx.lineTo(x + T / 2, y + T - 1);
        ctx.lineTo(x + 1, y + T / 2);
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.fillStyle = "rgba(139, 90, 0, 0.6)";
        ctx.beginPath();
        ctx.moveTo(x + T / 2, y + 3);
        ctx.lineTo(x + T - 4, y + T / 2);
        ctx.lineTo(x + T / 2, y + T - 4);
        ctx.lineTo(x + 4, y + T / 2);
        ctx.closePath();
        ctx.fill();
        const eagleGrad = ctx.createLinearGradient(x + T / 2, y + 3, x + T / 2, y + T - 3);
        eagleGrad.addColorStop(0, "#8B4513");
        eagleGrad.addColorStop(0.5, "#654321");
        eagleGrad.addColorStop(1, "#4a3000");
        ctx.fillStyle = eagleGrad;
        ctx.beginPath();
        ctx.moveTo(x + T / 2, y + 4);
        ctx.quadraticCurveTo(x + T / 2 - 2, y + 6, x + T / 2 - 2, y + 8);
        ctx.quadraticCurveTo(x + T / 2 - 3, y + 10, x + T / 2, y + T - 4);
        ctx.quadraticCurveTo(x + T / 2 + 3, y + 10, x + T / 2 + 2, y + 8);
        ctx.quadraticCurveTo(x + T / 2 + 2, y + 6, x + T / 2, y + 4);
        ctx.fill();
        ctx.fillStyle = "#5a3a10";
        ctx.beginPath();
        ctx.moveTo(x + T / 2 - 2, y + 6);
        ctx.quadraticCurveTo(x + T / 2 - 6, y + 4, x + T / 2 - 7, y + 7);
        ctx.quadraticCurveTo(x + T / 2 - 5, y + 9, x + T / 2 - 2, y + 8);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + T / 2 + 2, y + 6);
        ctx.quadraticCurveTo(x + T / 2 + 6, y + 4, x + T / 2 + 7, y + 7);
        ctx.quadraticCurveTo(x + T / 2 + 5, y + 9, x + T / 2 + 2, y + 8);
        ctx.fill();
        ctx.fillStyle = "#ffd700";
        ctx.beginPath();
        ctx.moveTo(x + T / 2 - 1, y + 4);
        ctx.lineTo(x + T / 2, y + 2);
        ctx.lineTo(x + T / 2 + 1, y + 4);
        ctx.lineTo(x + T / 2, y + 3);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ffff00";
        ctx.beginPath();
        ctx.ellipse(x + T / 2 - 1.5, y + 5.5, 1, 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x + T / 2 + 1.5, y + 5.5, 1, 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#000";
        ctx.beginPath();
        ctx.arc(x + T / 2 - 1.5, y + 5.5, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + T / 2 + 1.5, y + 5.5, 0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.8)";
        ctx.beginPath();
        ctx.arc(x + T / 2 - 1, y + 5, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + T / 2 + 2, y + 5, 0.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffa500";
        ctx.beginPath();
        ctx.moveTo(x + T / 2 - 1, y + 7);
        ctx.lineTo(x + T / 2, y + 10);
        ctx.lineTo(x + T / 2 + 1, y + 7);
        ctx.quadraticCurveTo(x + T / 2, y + 7.5, x + T / 2 - 1, y + 7);
        ctx.fill();
        ctx.fillStyle = "#ffd700";
        ctx.beginPath();
        ctx.arc(x + T / 2, y + 10, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#cc9900";
        ctx.beginPath();
        ctx.arc(x + T / 2, y + 10, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.beginPath();
        ctx.ellipse(x + T / 2 - 2, y + 5, 1, 0.5, -0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    _drawPlayerFallback(x, y, dir) {
      const ctx = this.ctx;
      const darker = "#8b6914";
      const lighter = "#d4b896";
      ctx.fillStyle = darker;
      ctx.fillRect(x, y + 1, 3, 14);
      ctx.fillRect(x + 13, y + 1, 3, 14);
      const trackOffset = this.frame % 4 * 2;
      ctx.fillStyle = "#a07840";
      for (let i = -1; i <= 1; i++) {
        ctx.fillRect(x + 0.5, y + 3 + i * 5 + trackOffset % 4, 2, 2);
        ctx.fillRect(x + 13.5, y + 3 + i * 5 + trackOffset % 4, 2, 2);
      }
      ctx.fillStyle = "#c19a6b";
      ctx.fillRect(x + 2, y + 2, 12, 12);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 2, y + 2, 12, 2);
      ctx.fillRect(x + 2, y + 12, 12, 2);
      ctx.fillStyle = lighter;
      ctx.fillRect(x + 4, y + 3, 8, 2);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 4, y + 4, 8, 8);
      ctx.fillStyle = "#c19a6b";
      if (dir === DIR_UP) {
        ctx.fillRect(x + 6, y - 4, 4, 10);
      } else if (dir === DIR_DOWN) {
        ctx.fillRect(x + 6, y + 10, 4, 10);
      } else if (dir === DIR_LEFT) {
        ctx.fillRect(x - 4, y + 6, 10, 4);
      } else {
        ctx.fillRect(x + 10, y + 6, 10, 4);
      }
    }
    _drawEnemyFallback(x, y, type, dir) {
      const colors = ["#888888", "#00BFFF", "#32CD32", "#4169E1", "#FF4444"];
      let color = colors[type] || "#888888";
      if (type === E_RED && Math.floor(this.frame / 8) % 2 === 0) color = "#ff6666";
      const ctx = this.ctx;
      const darker = this._shadeColor(color, -30);
      const lighter = this._shadeColor(color, 30);
      ctx.fillStyle = darker;
      ctx.fillRect(x, y + 1, 3, 14);
      ctx.fillRect(x + 13, y + 1, 3, 14);
      const trackOffset = this.frame % 4 * 2;
      ctx.fillStyle = color;
      for (let i = -1; i <= 1; i++) {
        ctx.fillRect(x + 0.5, y + 3 + i * 5 + trackOffset % 4, 2, 2);
        ctx.fillRect(x + 13.5, y + 3 + i * 5 + trackOffset % 4, 2, 2);
      }
      ctx.fillStyle = color;
      ctx.fillRect(x + 2, y + 2, 12, 12);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 2, y + 2, 12, 2);
      ctx.fillRect(x + 2, y + 12, 12, 2);
      ctx.fillStyle = lighter;
      ctx.fillRect(x + 4, y + 3, 8, 2);
      ctx.fillStyle = darker;
      ctx.fillRect(x + 4, y + 4, 8, 8);
      ctx.fillStyle = color;
      if (dir === DIR_UP) {
        ctx.fillRect(x + 6, y - 4, 4, 10);
      } else if (dir === DIR_DOWN) {
        ctx.fillRect(x + 6, y + 10, 4, 10);
      } else if (dir === DIR_LEFT) {
        ctx.fillRect(x - 4, y + 6, 10, 4);
      } else {
        ctx.fillRect(x + 10, y + 6, 10, 4);
      }
    }
    _shadeColor(color, percent) {
      const num = parseInt(color.replace("#", ""), 16);
      const amt = Math.round(2.55 * percent);
      const R = Math.max(0, Math.min(255, (num >> 16) + amt));
      const G = Math.max(0, Math.min(255, (num >> 8 & 255) + amt));
      const B = Math.max(0, Math.min(255, (num & 255) + amt));
      return "#" + (16777216 + R * 65536 + G * 256 + B).toString(16).slice(1);
    }
    _drawBulletFallback(x, y, color) {
      const ctx = this.ctx;
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 8);
      gradient.addColorStop(0, color);
      gradient.addColorStop(0.5, color);
      gradient.addColorStop(1, "transparent");
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#fff";
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.arc(x - 1, y - 1, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    renderExplosion(exp) {
      if (this.spriteManager && this.spriteManager.loaded) {
        this.spriteManager.drawExplosion(exp.x, exp.y, exp.frame);
        return;
      }
      const t = exp.frame;
      const type = exp.type;
      const ctx = this.ctx;
      if (type === "hit") {
        const maxFrames2 = 25;
        const progress2 = t / maxFrames2;
        const alpha2 = 1 - progress2;
        for (let i = 0; i < 12; i++) {
          const angle = i / 12 * Math.PI * 2 + progress2 * 3;
          const dist = progress2 * 15;
          const x = exp.x + Math.cos(angle) * dist;
          const y = exp.y + Math.sin(angle) * dist;
          const r = 150 + Math.random() * 100;
          ctx.fillStyle = `rgba(${r}, ${150 + Math.random() * 50}, 0, ${alpha2})`;
          ctx.fillRect(x - 1, y - 1, 3, 3);
        }
        ctx.fillStyle = `rgba(255, 255, 200, ${alpha2 * 0.8})`;
        ctx.beginPath();
        ctx.arc(exp.x, exp.y, 4 * (1 - progress2), 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      if (type === "crack") {
        const maxFrames2 = 25;
        const progress2 = t / maxFrames2;
        const alpha2 = 1 - progress2;
        ctx.strokeStyle = `rgba(255, 100, 50, ${alpha2})`;
        ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
          const angle = i / 6 * Math.PI * 2;
          const len = 8 + progress2 * 12;
          ctx.beginPath();
          ctx.moveTo(exp.x, exp.y);
          ctx.lineTo(exp.x + Math.cos(angle) * len, exp.y + Math.sin(angle) * len);
          ctx.stroke();
        }
        ctx.fillStyle = `rgba(255, 200, 100, ${alpha2})`;
        ctx.beginPath();
        ctx.arc(exp.x, exp.y, 3 * (1 - progress2 * 0.5), 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      if (type === "debris") {
        const maxFrames2 = 25;
        const progress2 = t / maxFrames2;
        const alpha2 = 1 - progress2;
        for (let i = 0; i < 6; i++) {
          const angle = i / 6 * Math.PI * 2 + progress2 * 2;
          const dist = progress2 * 12;
          const x = exp.x + Math.cos(angle) * dist;
          const y = exp.y + Math.sin(angle) * dist + progress2 * 8;
          ctx.fillStyle = `rgba(180, 80, 40, ${alpha2})`;
          ctx.fillRect(x - 3, y - 2, 6, 4);
        }
        ctx.strokeStyle = `rgba(200, 180, 160, ${alpha2 * 0.5})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(exp.x, exp.y, 6 + progress2 * 10, 0, Math.PI * 2);
        ctx.stroke();
        return;
      }
      if (type === "ricochet") {
        const maxFrames2 = 25;
        const progress2 = t / maxFrames2;
        const alpha2 = 1 - progress2;
        ctx.strokeStyle = `rgba(200, 200, 200, ${alpha2})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(exp.x, exp.y, 6 + progress2 * 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = `rgba(100, 100, 100, ${alpha2 * 0.5})`;
        ctx.beginPath();
        ctx.arc(exp.x, exp.y, 4 * (1 - progress2), 0, Math.PI * 2);
        ctx.fill();
        for (let i = 0; i < 8; i++) {
          const angle = i / 8 * Math.PI * 2;
          const dist = 5 + progress2 * 8;
          ctx.fillStyle = `rgba(150, 150, 150, ${alpha2 * 0.7})`;
          ctx.beginPath();
          ctx.arc(exp.x + Math.cos(angle) * dist, exp.y + Math.sin(angle) * dist, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        return;
      }
      if (type === "boundary") {
        const size = t < 3 ? 4 : 4 - t;
        if (size > 0) {
          ctx.fillStyle = "#AAA";
          ctx.beginPath();
          ctx.arc(exp.x, exp.y, size, 0, Math.PI * 2);
          ctx.fill();
        }
        return;
      }
      const maxFrames = 40;
      const progress = t / maxFrames;
      const alpha = 1 - progress;
      const cx = exp.x, cy = exp.y;
      const coreRadius = progress * 12;
      const coreGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius);
      coreGradient.addColorStop(0, `rgba(255, 255, 200, ${alpha})`);
      coreGradient.addColorStop(0.5, `rgba(255, 200, 100, ${alpha * 0.5})`);
      coreGradient.addColorStop(1, "transparent");
      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2);
      ctx.fill();
      if (progress < 0.6) {
        const fireRadius = 8 + progress * 15;
        ctx.fillStyle = `rgba(255, ${200 - progress * 50}, 50, ${alpha * 0.8})`;
        ctx.beginPath();
        ctx.arc(cx, cy, fireRadius, 0, Math.PI * 2);
        ctx.fill();
      }
      if (progress < 0.6) {
        const fragmentCount = 4 + Math.floor(progress * 8);
        for (let i = 0; i < fragmentCount; i++) {
          const angle = i / fragmentCount * Math.PI * 2 + progress * 3;
          const dist = progress * 20;
          const fx = cx + Math.cos(angle) * dist;
          const fy = cy + Math.sin(angle) * dist;
          const fsize = 3 - progress * 2;
          if (fsize > 0) {
            ctx.fillStyle = `rgba(255, ${150 - progress * 50}, 50, ${alpha})`;
            ctx.fillRect(fx - fsize / 2, fy - fsize / 2, fsize, fsize);
          }
        }
      }
      if (progress > 0.3) {
        const smokeAlpha = (1 - progress) * 0.5;
        const smokeRadius = 10 + progress * 10;
        ctx.fillStyle = `rgba(255, 100, 0, ${smokeAlpha})`;
        ctx.beginPath();
        ctx.arc(cx, cy, smokeRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    renderPause() {
      this.ctx.fillStyle = "rgba(20,20,30,0.95)";
      this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
      const blink = Math.floor(this.frame / 22) % 2 === 0;
      if (blink) {
        this.ctx.shadowColor = "rgba(255,255,255,0.5)";
        this.ctx.shadowBlur = 15;
        this.ctx.fillStyle = "#FFF";
        this.ctx.font = '16px "Press Start 2P", monospace';
        this.ctx.textAlign = "center";
        this.ctx.fillText("PAUSE", 128, 116);
        this.ctx.shadowBlur = 0;
      }
      this.ctx.fillStyle = "#555";
      this.ctx.font = '7px "Press Start 2P", monospace';
      this.ctx.fillText("PRESS P TO RESUME", 128, 150);
    }
    renderClear() {
      this.ctx.fillStyle = "rgba(0,0,0,0.85)";
      this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
      const clearGrad = this.ctx.createLinearGradient(64, 80, 192, 120);
      clearGrad.addColorStop(0, "#8f8");
      clearGrad.addColorStop(0.5, "#4a6a4a");
      clearGrad.addColorStop(1, "#2a4a2a");
      this.ctx.shadowColor = "#8f8";
      this.ctx.shadowBlur = 20 + Math.sin(this.frame * 0.1) * 10;
      this.ctx.fillStyle = clearGrad;
      this.ctx.font = '14px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText("STAGE CLEAR", 128, 100);
      this.ctx.shadowBlur = 0;
      this.ctx.fillStyle = "#ffcc00";
      this.ctx.font = '10px "Press Start 2P", monospace';
      this.ctx.shadowColor = "#ffcc00";
      this.ctx.shadowBlur = 10;
      this.ctx.fillText("BONUS +1000", 128, 130);
      this.ctx.shadowBlur = 0;
      this.ctx.fillStyle = "#FFF";
      this.ctx.font = '10px "Press Start 2P", monospace';
      this.ctx.fillText(`SCORE ${this.score}`, 128, 155);
      if (Math.floor(this.frame / 30) % 2 === 0) {
        this.ctx.fillStyle = "#8f8";
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.fillText("PRESS ENTER", 128, 185);
      }
    }
    renderGameOver() {
      this.ctx.fillStyle = "rgba(0,0,0,0.85)";
      this.ctx.fillRect(0, 0, WIDTH, HEIGHT);
      const flicker = Math.floor(this.frame / 10) % 2 === 0 ? 1 : 0.7;
      this.ctx.shadowColor = "#f66";
      this.ctx.shadowBlur = 25 * flicker;
      this.ctx.fillStyle = `rgba(255, 68, 68, ${flicker})`;
      this.ctx.font = '16px "Press Start 2P", monospace';
      this.ctx.textAlign = "center";
      this.ctx.fillText("GAME OVER", 128, 100);
      this.ctx.shadowBlur = 0;
      this.ctx.fillStyle = "#FFF";
      this.ctx.font = '10px "Press Start 2P", monospace';
      this.ctx.fillText(`SCORE ${this.score}`, 128, 140);
      if (Math.floor(this.frame / 30) % 2 === 0) {
        this.ctx.fillStyle = "#888";
        this.ctx.font = '8px "Press Start 2P", monospace';
        this.ctx.fillText("PRESS SPACE TO CONTINUE", 128, 175);
      }
    }
  };
})();
