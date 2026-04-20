/**
 * 子弹类
 * 负责子弹的移动和属性
 */

import { TILE_SIZE, GRID_WIDTH, GRID_HEIGHT } from './Game.js';
import { DIR_VECTORS } from './Tank.js';

// 子弹速度
const BULLET_SPEED = 7;

export class Bullet {
    /**
     * 构造函数
     * @param {number} x - X坐标
     * @param {number} y - Y坐标
     * @param {number} direction - 方向 (0-3)
     * @param {string} owner - 所有者 ('player' 或 'enemy')
     */
    constructor(x, y, direction, owner) {
        this.x = x;
        this.y = y;
        this.direction = direction;
        this.owner = owner;

        // 子弹尺寸
        this.width = 6;
        this.height = 6;

        // 移动速度
        this.speed = BULLET_SPEED;

        // 活跃状态
        this.active = true;
    }

    /**
     * 更新子弹位置
     */
    update() {
        const dir = DIR_VECTORS[this.direction];
        this.x += dir.x * this.speed;
        this.y += dir.y * this.speed;

        // 检查边界
        if (this.x < 0 || this.x > GRID_WIDTH * TILE_SIZE ||
            this.y < 0 || this.y > GRID_HEIGHT * TILE_SIZE) {
            this.active = false;
        }
    }

    /**
     * 获取子弹颜色
     */
    getColor() {
        return this.owner === 'player' ? '#FFEB3B' : '#FF5722';
    }
}
