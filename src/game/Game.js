/**
 * 游戏主类
 * 负责游戏核心逻辑、状态管理和游戏循环
 */

import { Tank } from './Tank.js';
import { EnemyTank } from './EnemyTank.js';
import { Bullet } from './Bullet.js';
import { Level, LEVELS } from './Level.js';
import { SoundManager } from './SoundManager.js';

// 游戏状态枚举
const GameState = {
    MENU: 'menu',           // 开始菜单
    PLAYING: 'playing',      // 游戏进行中
    PAUSED: 'paused',       // 暂停
    LEVEL_COMPLETE: 'level_complete', // 关卡完成
    GAME_OVER: 'game_over', // 游戏结束
    VICTORY: 'victory'      // 胜利
};

// 格子尺寸常量
const TILE_SIZE = 40;
// 游戏区域格子数
const GRID_WIDTH = 13;
const GRID_HEIGHT = 12;

export { GameState, TILE_SIZE, GRID_WIDTH, GRID_HEIGHT };

export class Game {
    /**
     * 构造函数
     * @param {HTMLCanvasElement} canvas - 游戏画布
     * @param {Renderer} renderer - 渲染器实例
     * @param {InputHandler} inputHandler - 输入处理器实例
     */
    constructor(canvas, renderer, inputHandler) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.renderer = renderer;
        this.inputHandler = inputHandler;

        // 游戏状态
        this.state = GameState.MENU;

        // 分数、生命、关卡
        this.score = 0;
        this.lives = 3;
        this.currentLevel = 0;
        this.totalLevels = LEVELS.length;

        // 游戏对象
        this.player = null;
        this.enemies = [];
        this.bullets = [];
        this.map = null;

        // 敌人管理
        this.enemiesSpawned = 0;      // 已生成的敌人数量
        this.enemiesDestroyed = 0;    // 已消灭的敌人数量
        this.totalEnemiesInLevel = 0; // 当前关卡总敌人数量
        this.enemiesPerSpawn = 4;     // 每次生成的敌人数量
        this.spawnTimer = 0;          // 生成计时器
        this.spawnInterval = 180;     // 生成间隔 (帧)

        // 爆炸效果
        this.explosions = [];

        // 音效管理
        this.soundManager = new SoundManager();

        // 游戏循环
        this.lastTime = 0;
        this.accumulator = 0;
        this.fixedTimeStep = 1000 / 60; // 60 FPS

        // 帧率控制
        this.frameCount = 0;

        // 绑定方法
        this.gameLoop = this.gameLoop.bind(this);

        // 初始化关卡数据
        this.initLevelData();
    }

    /**
     * 初始化关卡数据
     */
    initLevelData() {
        // 关卡配置: [总敌人数, 每波数量, 生成间隔]
        this.levelConfig = [
            { enemies: 20, perSpawn: 4, interval: 180 },  // 第1关
            { enemies: 30, perSpawn: 5, interval: 150 },  // 第2关
            { enemies: 40, perSpawn: 5, interval: 120 }   // 第3关
        ];
    }

    /**
     * 启动游戏
     */
    start() {
        // 设置画布样式
        this.setupCanvas();

        // 监听输入事件
        this.setupInputListeners();

        // 启动游戏循环
        requestAnimationFrame(this.gameLoop);

        console.log('游戏已启动!');
    }

    /**
     * 设置画布样式
     */
    setupCanvas() {
        // 禁用图像平滑以保持像素风格
        this.ctx.imageSmoothingEnabled = false;
    }

    /**
     * 设置输入监听
     */
    setupInputListeners() {
        // 键盘事件处理
        document.addEventListener('keydown', (e) => {
            this.handleKeyDown(e);
        });

        document.addEventListener('keyup', (e) => {
            this.handleKeyUp(e);
        });
    }

    /**
     * 处理键盘按下事件
     */
    handleKeyDown(e) {
        const key = e.key;

        // 菜单状态下
        if (this.state === GameState.MENU) {
            if (key === 'Enter' || key === ' ') {
                this.startGame();
            }
            return;
        }

        // 游戏结束状态下
        if (this.state === GameState.GAME_OVER || this.state === GameState.VICTORY) {
            if (key === 'Enter' || key === 'r' || key === 'R') {
                this.restartGame();
            }
            return;
        }

        // 暂停/继续切换
        if (key === 'p' || key === 'P') {
            if (this.state === GameState.PLAYING) {
                this.pauseGame();
            } else if (this.state === GameState.PAUSED) {
                this.resumeGame();
            }
            return;
        }

        // 重新开始
        if (key === 'r' || key === 'R') {
            this.restartLevel();
            return;
        }
    }

    /**
     * 处理键盘释放事件
     */
    handleKeyUp(e) {
        // 将按键状态传递给输入处理器
        this.inputHandler.handleKeyUp(e.key);
    }

    /**
     * 开始游戏
     */
    startGame() {
        // 重置游戏状态
        this.score = 0;
        this.lives = 3;
        this.currentLevel = 0;

        // 初始化当前关卡
        this.initLevel();

        // 开始游戏
        this.state = GameState.PLAYING;

        console.log(`开始游戏! 第${this.currentLevel + 1}关`);
    }

    /**
     * 初始化关卡
     */
    initLevel() {
        // 获取关卡配置
        const config = this.levelConfig[this.currentLevel];
        this.totalEnemiesInLevel = config.enemies;
        this.enemiesPerSpawn = config.perSpawn;
        this.spawnInterval = config.interval;

        // 重置敌人计数
        this.enemiesSpawned = 0;
        this.enemiesDestroyed = 0;
        this.spawnTimer = 0;

        // 加载地图
        this.map = new Level(this.currentLevel);

        // 创建玩家坦克
        this.player = new Tank(
            this.map.playerStart.x * TILE_SIZE,
            this.map.playerStart.y * TILE_SIZE,
            'player'
        );

        // 清空敌人数组
        this.enemies = [];
        this.bullets = [];
        this.explosions = [];

        // 更新UI
        this.updateUI();

        console.log(`关卡${this.currentLevel + 1}初始化完成!`);
    }

    /**
     * 暂停游戏
     */
    pauseGame() {
        this.state = GameState.PAUSED;
        console.log('游戏已暂停');
    }

    /**
     * 继续游戏
     */
    resumeGame() {
        this.state = GameState.PLAYING;
        console.log('游戏继续');
    }

    /**
     * 重新开始当前关卡
     */
    restartLevel() {
        if (this.state === GameState.MENU) return;

        // 如果生命为0，重新开始游戏
        if (this.lives <= 0) {
            this.restartGame();
            return;
        }

        // 重新初始化当前关卡
        this.initLevel();
        this.state = GameState.PLAYING;

        console.log('关卡重新开始');
    }

    /**
     * 重新开始游戏
     */
    restartGame() {
        this.state = GameState.MENU;
        this.score = 0;
        this.lives = 3;
        this.currentLevel = 0;
        this.initLevelData();
    }

    /**
     * 游戏主循环
     */
    gameLoop(currentTime) {
        // 计算时间增量
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;

        // 累积时间
        this.accumulator += deltaTime;

        // 固定时间步更新
        while (this.accumulator >= this.fixedTimeStep) {
            this.update();
            this.accumulator -= this.fixedTimeStep;
        }

        // 渲染
        this.render();

        // 继续循环
        requestAnimationFrame(this.gameLoop);
    }

    /**
     * 更新游戏逻辑
     */
    update() {
        this.frameCount++;

        switch (this.state) {
            case GameState.MENU:
                this.updateMenu();
                break;
            case GameState.PLAYING:
                this.updatePlaying();
                break;
            case GameState.PAUSED:
                // 暂停状态下不更新
                break;
            case GameState.LEVEL_COMPLETE:
                this.updateLevelComplete();
                break;
            case GameState.GAME_OVER:
            case GameState.VICTORY:
                this.updateEndScreen();
                break;
        }
    }

    /**
     * 更新菜单状态
     */
    updateMenu() {
        // 菜单动画效果
    }

    /**
     * 更新游戏进行中状态
     */
    updatePlaying() {
        // 更新玩家
        if (this.player && this.player.alive) {
            this.updatePlayer();
        }

        // 更新敌人
        this.updateEnemies();

        // 更新子弹
        this.updateBullets();

        // 生成敌人
        this.spawnEnemies();

        // 更新爆炸效果
        this.updateExplosions();

        // 检查游戏结束条件
        this.checkWinCondition();
        this.checkLoseCondition();

        // 更新UI
        this.updateUI();
    }

    /**
     * 更新玩家坦克
     */
    updatePlayer() {
        // 获取输入
        const input = this.inputHandler.getInput();

        // 更新移动
        this.player.update(input, this.map, this.enemies);

        // 处理射击
        if (input.shoot && this.player.canShoot()) {
            this.playerShoot();
        }

        // 更新子弹冷却
        this.player.updateCooldown();
    }

    /**
     * 玩家射击
     */
    playerShoot() {
        const bullet = this.player.shoot();
        if (bullet) {
            this.bullets.push(bullet);
            this.soundManager.playShoot();
        }
    }

    /**
     * 更新敌人坦克
     */
    updateEnemies() {
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];

            // 更新敌人AI
            enemy.update(this.map, this.player, this.enemies, this.bullets);

            // 检查是否应该射击
            if (enemy.shouldShoot()) {
                const bullet = enemy.shoot();
                if (bullet) {
                    this.bullets.push(bullet);
                    this.soundManager.playShoot();
                }
            }

            // 检查敌人是否死亡
            if (!enemy.alive) {
                // 添加爆炸效果
                this.addExplosion(enemy.x + TILE_SIZE / 2, enemy.y + TILE_SIZE / 2);
                this.enemies.splice(i, 1);
                this.enemiesDestroyed++;
                this.score += 100;
                this.soundManager.playExplosion();
            }
        }
    }

    /**
     * 更新子弹
     */
    updateBullets() {
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];

            // 更新子弹位置
            bullet.update();

            // 检查与地图的碰撞
            const tileX = Math.floor(bullet.x / TILE_SIZE);
            const tileY = Math.floor(bullet.y / TILE_SIZE);

            if (this.map.isCollidable(tileX, tileY)) {
                // 子弹碰到墙壁
                this.addExplosion(bullet.x, bullet.y);
                this.bullets.splice(i, 1);
                this.soundManager.playHit();
                continue;
            }

            // 检查与其他子弹的碰撞
            for (let j = this.bullets.length - 1; j >= 0; j--) {
                if (i !== j && this.bullets[j].owner !== bullet.owner) {
                    if (this.checkBulletCollision(bullet, this.bullets[j])) {
                        this.addExplosion(bullet.x, bullet.y);
                        this.bullets.splice(i, 1);
                        this.bullets.splice(j, 1);
                        break;
                    }
                }
            }

            // 检查与玩家坦克的碰撞
            if (bullet.owner === 'enemy' && this.player && this.player.alive) {
                if (this.checkTankBulletCollision(this.player, bullet)) {
                    this.playerHit();
                    this.bullets.splice(i, 1);
                    continue;
                }
            }

            // 检查与敌方坦克的碰撞
            if (bullet.owner === 'player') {
                for (const enemy of this.enemies) {
                    if (enemy.alive && this.checkTankBulletCollision(enemy, bullet)) {
                        enemy.hit();
                        this.bullets.splice(i, 1);
                        break;
                    }
                }
            }

            // 移除出界的子弹
            if (bullet.x < 0 || bullet.x > GRID_WIDTH * TILE_SIZE ||
                bullet.y < 0 || bullet.y > GRID_HEIGHT * TILE_SIZE) {
                this.bullets.splice(i, 1);
            }
        }
    }

    /**
     * 检查子弹碰撞
     */
    checkBulletCollision(b1, b2) {
        const dx = b1.x - b2.x;
        const dy = b1.y - b2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        return dist < 10;
    }

    /**
     * 检查坦克与子弹碰撞
     */
    checkTankBulletCollision(tank, bullet) {
        return bullet.x > tank.x && bullet.x < tank.x + TILE_SIZE &&
               bullet.y > tank.y && bullet.y < tank.y + TILE_SIZE;
    }

    /**
     * 玩家被击中
     */
    playerHit() {
        this.addExplosion(this.player.x + TILE_SIZE / 2, this.player.y + TILE_SIZE / 2);
        this.soundManager.playExplosion();
        this.lives--;

        if (this.lives <= 0) {
            this.player.alive = false;
            this.state = GameState.GAME_OVER;
        } else {
            // 重置玩家位置
            this.player.reset(this.map.playerStart.x * TILE_SIZE, this.map.playerStart.y * TILE_SIZE);
        }
    }

    /**
     * 生成敌人
     */
    spawnEnemies() {
        // 检查是否可以生成
        if (this.enemiesSpawned >= this.totalEnemiesInLevel) return;
        if ( this.enemies.length >= 4) return;

        this.spawnTimer++;

        if (this.spawnTimer >= this.spawnInterval) {
            this.spawnTimer = 0;

            // 获取出生点
            const spawnPoints = this.map.getEnemySpawnPoints();
            const availablePoints = spawnPoints.filter(point => {
                // 检查位置是否空闲
                const x = point.x * TILE_SIZE;
                const y = point.y * TILE_SIZE;
                return !this.isPositionOccupied(x, y);
            });

            // 生成敌人
            const count = Math.min(this.enemiesPerSpawn, this.totalEnemiesInLevel - this.enemiesSpawned);

            for (let i = 0; i < count && availablePoints.length > 0; i++) {
                const idx = Math.floor(Math.random() * availablePoints.length);
                const point = availablePoints.splice(idx, 1)[0];

                // 随机选择敌人类型
                const types = ['basic', 'fast', 'armored'];
                const type = types[Math.floor(Math.random() * types.length)];

                const enemy = new EnemyTank(
                    point.x * TILE_SIZE,
                    point.y * TILE_SIZE,
                    type
                );
                this.enemies.push(enemy);
                this.enemiesSpawned++;
            }
        }
    }

    /**
     * 检查位置是否被占用
     */
    isPositionOccupied(x, y) {
        // 检查玩家
        if (this.player && this.player.alive) {
            const dx = Math.abs(this.player.x - x);
            const dy = Math.abs(this.player.y - y);
            if (dx < TILE_SIZE && dy < TILE_SIZE) return true;
        }

        // 检查其他敌人
        for (const enemy of this.enemies) {
            const dx = Math.abs(enemy.x - x);
            const dy = Math.abs(enemy.y - y);
            if (dx < TILE_SIZE && dy < TILE_SIZE) return true;
        }

        return false;
    }

    /**
     * 添加爆炸效果
     */
    addExplosion(x, y) {
        this.explosions.push({
            x: x,
            y: y,
            frame: 0,
            maxFrames: 20
        });
    }

    /**
     * 更新爆炸效果
     */
    updateExplosions() {
        for (let i = this.explosions.length - 1; i >= 0; i--) {
            this.explosions[i].frame++;
            if (this.explosions[i].frame >= this.explosions[i].maxFrames) {
                this.explosions.splice(i, 1);
            }
        }
    }

    /**
     * 检查胜利条件
     */
    checkWinCondition() {
        if (this.enemiesSpawned >= this.totalEnemiesInLevel &&
            this.enemies.length === 0 &&
            this.state === GameState.PLAYING) {

            // 进入下一关或胜利
            if (this.currentLevel < this.totalLevels - 1) {
                this.currentLevel++;
                this.initLevel();
            } else {
                this.state = GameState.VICTORY;
                console.log('恭喜通关!');
            }
        }
    }

    /**
     * 检查失败条件
     */
    checkLoseCondition() {
        // 检查基地是否被摧毁
        if (this.map && this.map.baseDestroyed) {
            this.state = GameState.GAME_OVER;
            console.log('基地被摧毁!');
        }
    }

    /**
     * 更新关卡完成状态
     */
    updateLevelComplete() {
        // 播放过渡动画
    }

    /**
     * 更新结束画面
     */
    updateEndScreen() {
        // 等待输入
    }

    /**
     * 更新UI显示
     */
    updateUI() {
        document.getElementById('scoreDisplay').textContent = `分数: ${this.score}`;
        document.getElementById('levelDisplay').textContent = `关卡: ${this.currentLevel + 1}`;
        document.getElementById('livesDisplay').textContent = `生命: ${this.lives}`;
        document.getElementById('enemiesDisplay').textContent =
            `敌人: ${this.totalEnemiesInLevel - this.enemiesDestroyed}`;
    }

    /**
     * 渲染游戏
     */
    render() {
        // 清空画布
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        switch (this.state) {
            case GameState.MENU:
                this.renderMenu();
                break;
            case GameState.PLAYING:
            case GameState.PAUSED:
                this.renderGame();
                if (this.state === GameState.PAUSED) {
                    this.renderPauseOverlay();
                }
                break;
            case GameState.LEVEL_COMPLETE:
                this.renderGame();
                this.renderLevelComplete();
                break;
            case GameState.GAME_OVER:
                this.renderGame();
                this.renderGameOver();
                break;
            case GameState.VICTORY:
                this.renderGame();
                this.renderVictory();
                break;
        }
    }

    /**
     * 渲染菜单
     */
    renderMenu() {
        this.renderer.renderMenu();
    }

    /**
     * 渲染游戏画面
     */
    renderGame() {
        // 渲染地图
        if (this.map) {
            this.renderer.renderMap(this.map);
        }

        // 渲染玩家
        if (this.player && this.player.alive) {
            this.renderer.renderTank(this.player);
        }

        // 渲染敌人
        for (const enemy of this.enemies) {
            this.renderer.renderTank(enemy);
        }

        // 渲染子弹
        for (const bullet of this.bullets) {
            this.renderer.renderBullet(bullet);
        }

        // 渲染爆炸效果
        for (const exp of this.explosions) {
            this.renderer.renderExplosion(exp);
        }
    }

    /**
     * 渲染暂停覆盖层
     */
    renderPauseOverlay() {
        this.renderer.renderPauseOverlay();
    }

    /**
     * 渲染关卡完成
     */
    renderLevelComplete() {
        this.renderer.renderLevelComplete(this.currentLevel + 1);
    }

    /**
     * 渲染游戏结束
     */
    renderGameOver() {
        this.renderer.renderGameOver(this.score);
    }

    /**
     * 渲染胜利画面
     */
    renderVictory() {
        this.renderer.renderVictory(this.score);
    }
}
