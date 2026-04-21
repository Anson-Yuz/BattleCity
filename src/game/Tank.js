/**
 * 坦克类
 * 玩家坦克和敌方坦克的基类
 */

import { TILE_SIZE } from './Game.js';
import { Bullet } from './Bullet.js';

// 方向常量
const Direction = {
    UP: 0,
    RIGHT: 1,
    DOWN: 2,
    LEFT: 3
};

// 方向向量
const DIR_VECTORS = [
    { x: 0, y: -1 },  // 上
    { x: 1, y: 0 },   // 右
    { x: 0, y: 1 },   // 下
    { x: -1, y: 0 }   // 左
];

export { Direction, DIR_VECTORS };

export class Tank {
    /**
     * 构造函数
     * @param {number} x - X坐标
     * @param {number} y - Y坐标
     * @param {string} owner - 所有者 ('player' 或 'enemy')
     */
    constructor(x, y, owner) {
        this.x = x;
        this.y = y;
        this.owner = owner;

        // 坦克尺寸
        this.width = TILE_SIZE;
        this.height = TILE_SIZE;

        // 移动属性
        this.speed = owner === 'player' ? 2 : 1.5;  // 原版FC: 玩家2, 敌人1.5(见ENEMY_DATA)
        this.direction = Direction.UP;
        this.moving = false;

        // 射击属性
        this.shootCooldown = 0;
        this.shootInterval = 20; // 帧间隔

        // 状态
        this.alive = true;

        // 移动缓冲 (用于平滑移动)
        this.moveBuffer = 0;
    }

    /**
     * 更新坦克
     * @param {Object} input - 输入状态
     * @param {Level} map - 地图对象
     * @param {Array} enemies - 敌人数组
     */
    update(input, map, enemies) {
        if (!this.alive) return;

        // 计算新位置
        let dx = 0, dy = 0;
        let newDirection = this.direction;

        if (input.up) {
            dy = -this.speed;
            newDirection = Direction.UP;
        } else if (input.down) {
            dy = this.speed;
            newDirection = Direction.DOWN;
        } else if (input.left) {
            dx = -this.speed;
            newDirection = Direction.LEFT;
        } else if (input.right) {
            dx = this.speed;
            newDirection = Direction.RIGHT;
        }

        // 如果有移动，更新方向
        if (dx !== 0 || dy !== 0) {
            this.direction = newDirection;
            this.moving = true;

            // 尝试移动
            this.tryMove(dx, dy, map, enemies);
        } else {
            this.moving = false;
        }
    }

    /**
     * 尝试移动
     */
    tryMove(dx, dy, map, enemies) {
        const newX = this.x + dx;
        const newY = this.y + dy;

        // 检查碰撞
        if (!this.checkCollision(newX, newY, map, enemies)) {
            this.x = newX;
            this.y = newY;
        } else {
            // 尝试单独移动X或Y
            if (dx !== 0 && !this.checkCollision(this.x + dx, this.y, map, enemies)) {
                this.x += dx;
            } else if (dy !== 0 && !this.checkCollision(this.x, this.y + dy, map, enemies)) {
                this.y += dy;
            }
        }

        // 边界检查
        this.x = Math.max(0, Math.min(this.x, map.width * TILE_SIZE - this.width));
        this.y = Math.max(0, Math.min(this.y, map.height * TILE_SIZE - this.height));
    }

    /**
     * 检查碰撞
     */
    checkCollision(x, y, map, enemies) {
        // 检查地图碰撞
        const tileX1 = Math.floor(x / TILE_SIZE);
        const tileY1 = Math.floor(y / TILE_SIZE);
        const tileX2 = Math.floor((x + this.width - 1) / TILE_SIZE);
        const tileY2 = Math.floor((y + this.height - 1) / TILE_SIZE);

        for (let ty = tileY1; ty <= tileY2; ty++) {
            for (let tx = tileX1; tx <= tileX2; tx++) {
                if (map.isCollidable(tx, ty)) {
                    return true;
                }
            }
        }

        // 检查与其他坦克的碰撞
        for (const enemy of enemies) {
            if (enemy !== this && enemy.alive) {
                if (this.checkTankCollision(x, y, enemy)) {
                    return true;
                }
            }
        }

        return false;
    }

    /**
     * 检查坦克碰撞
     */
    checkTankCollision(x, y, tank) {
        return x < tank.x + tank.width &&
               x + this.width > tank.x &&
               y < tank.y + tank.height &&
               y + this.height > tank.y;
    }

    /**
     * 检查是否可以射击
     */
    canShoot() {
        return this.shootCooldown <= 0;
    }

    /**
     * 射击
     * @returns {Bullet|null} 子弹对象
     */
    shoot() {
        if (!this.canShoot()) return null;

        this.shootCooldown = this.shootInterval;

        // 计算子弹位置 (坦克中心)
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;

        // 根据方向偏移
        const dir = DIR_VECTORS[this.direction];
        const bulletX = centerX + dir.x * (this.width / 2);
        const bulletY = centerY + dir.y * (this.height / 2);

        return new Bullet(bulletX, bulletY, this.direction, this.owner);
    }

    /**
     * 更新射击冷却
     */
    updateCooldown() {
        if (this.shootCooldown > 0) {
            this.shootCooldown--;
        }
    }

    /**
     * 重置位置
     */
    reset(x, y) {
        this.x = x;
        this.y = y;
        this.direction = Direction.UP;
        this.alive = true;
        this.shootCooldown = 0;
    }

    /**
     * 获取坦克颜色
     */
    getColor() {
        return this.owner === 'player' ? '#4CAF50' : '#F44336';
    }

    /**
     * 获取坦克炮管方向
     */
    getBarrelDirection() {
        return this.direction;
    }
}
