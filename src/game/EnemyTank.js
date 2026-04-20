/**
 * 敌方坦克AI类
 * 继承自Tank类，实现敌方AI行为
 */

import { Tank, Direction, DIR_VECTORS } from './Tank.js';
import { TILE_SIZE } from './Game.js';

export class EnemyTank extends Tank {
    /**
     * 构造函数
     * @param {number} x - X坐标
     * @param {number} y - Y坐标
     * @param {string} type - 敌人类型 ('basic', 'fast', 'armored')
     */
    constructor(x, y, type = 'basic') {
        super(x, y, 'enemy');

        // 敌人类型属性
        this.type = type;
        this.setTypeProperties();

        // AI行为
        this.aiTimer = 0;
        this.aiInterval = 30 + Math.floor(Math.random() * 30); // 随机间隔
        this.currentMove = Direction.UP;
        this.stuckCounter = 0;
        this.lastX = x;
        this.lastY = y;

        // 射击逻辑
        this.shootChance = 0.02; // 每帧射击概率
    }

    /**
     * 设置类型属性
     */
    setTypeProperties() {
        switch (this.type) {
            case 'fast':
                this.speed = 3;
                this.shootInterval = 25;
                this.color = '#FFEB3B'; // 黄色
                break;
            case 'armored':
                this.speed = 1.5;
                this.shootInterval = 15;
                this.color = '#2196F3'; // 蓝色
                this.health = 2;
                break;
            case 'basic':
            default:
                this.speed = 2;
                this.shootInterval = 20;
                this.color = '#F44336'; // 红色
                this.health = 1;
                break;
        }
    }

    /**
     * 更新敌方坦克AI
     */
    update(map, player, enemies, bullets) {
        if (!this.alive) return;

        this.aiTimer++;

        // 尝试朝玩家方向移动
        if (this.aiTimer >= this.aiInterval) {
            this.aiTimer = 0;
            this.decideAction(map, player);
        }

        // 检查是否卡住
        if (this.isStuck()) {
            this.changeDirection(map);
        }

        // 执行移动
        this.executeMove(map, enemies);

        // 更新冷却
        this.updateCooldown();
    }

    /**
     * 决定AI行动
     */
    decideAction(map, player) {
        // 随机决定方向
        const directions = [Direction.UP, Direction.RIGHT, Direction.DOWN, Direction.LEFT];
        const validDirections = directions.filter(dir => {
            return this.canMoveInDirection(dir, map);
        });

        if (validDirections.length > 0) {
            // 优先朝向玩家
            if (player && player.alive) {
                const dirToPlayer = this.getDirectionToPlayer(player);
                if (validDirections.includes(dirToPlayer) && Math.random() > 0.3) {
                    this.currentMove = dirToPlayer;
                    return;
                }
            }

            // 随机选择
            this.currentMove = validDirections[Math.floor(Math.random() * validDirections.length)];
        }
    }

    /**
     * 获取朝向玩家的方向
     */
    getDirectionToPlayer(player) {
        const dx = player.x - this.x;
        const dy = player.y - this.y;

        if (Math.abs(dx) > Math.abs(dy)) {
            return dx > 0 ? Direction.RIGHT : Direction.LEFT;
        } else {
            return dy > 0 ? Direction.DOWN : Direction.UP;
        }
    }

    /**
     * 检查是否卡住
     */
    isStuck() {
        const moved = Math.abs(this.x - this.lastX) + Math.abs(this.y - this.lastY);
        if (moved < 1) {
            this.stuckCounter++;
        } else {
            this.stuckCounter = 0;
        }
        this.lastX = this.x;
        this.lastY = this.y;
        return this.stuckCounter > 10;
    }

    /**
     * 改变方向
     */
    changeDirection(map) {
        this.stuckCounter = 0;
        const directions = [Direction.UP, Direction.RIGHT, Direction.DOWN, Direction.LEFT];

        // 尝试找到可以移动的方向
        for (const dir of directions) {
            if (dir !== this.currentMove && this.canMoveInDirection(dir, map)) {
                this.currentMove = dir;
                return;
            }
        }
    }

    /**
     * 检查是否可以在某方向移动
     */
    canMoveInDirection(dir, map) {
        const testX = this.x + DIR_VECTORS[dir].x * this.speed * 2;
        const testY = this.y + DIR_VECTORS[dir].y * this.speed * 2;

        // 检查边界
        if (testX < 0 || testX > map.width * TILE_SIZE - this.width ||
            testY < 0 || testY > map.height * TILE_SIZE - this.height) {
            return false;
        }

        // 检查碰撞
        const tileX = Math.floor(testX / TILE_SIZE);
        const tileY = Math.floor(testY / TILE_SIZE);

        return !map.isCollidable(tileX, tileY);
    }

    /**
     * 执行移动
     */
    executeMove(map, enemies) {
        const dir = DIR_VECTORS[this.currentMove];
        const dx = dir.x * this.speed;
        const dy = dir.y * this.speed;

        this.direction = this.currentMove;
        this.tryMove(dx, dy, map, enemies);
    }

    /**
     * 检查是否应该射击
     */
    shouldShoot() {
        if (this.shootCooldown > 0) return false;
        return Math.random() < this.shootChance;
    }

    /**
     * 被击中
     */
    hit() {
        if (this.health) {
            this.health--;
            if (this.health <= 0) {
                this.alive = false;
            }
        } else {
            this.alive = false;
        }
    }

    /**
     * 获取颜色
     */
    getColor() {
        return this.color;
    }
}
