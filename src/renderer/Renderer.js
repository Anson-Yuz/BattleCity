/**
 * 渲染器类
 * 负责所有游戏元素的绘制
 */

import { TILE_SIZE, GRID_WIDTH, GRID_HEIGHT } from '../game/Game.js';
import { TileType } from '../game/Level.js';
import { Direction } from '../game/Tank.js';

export class Renderer {
    /**
     * 构造函数
     * @param {HTMLCanvasElement} canvas - 画布元素
     */
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');

        // 禁用图像平滑
        this.ctx.imageSmoothingEnabled = false;

        // 动画帧计数
        this.frameCount = 0;
    }

    /**
     * 获取上下文
     */
    getContext() {
        return this.ctx;
    }

    /**
     * 清空画布
     */
    clear() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    /**
     * 渲染菜单
     */
    renderMenu() {
        this.clear();

        // 背景
        this.ctx.fillStyle = '#1a1a2e';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 标题
        this.ctx.fillStyle = '#e94560';
        this.ctx.font = 'bold 48px "Courier New", monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('BATTLE CITY', this.canvas.width / 2, 150);

        // 坦克图标
        this.drawTankIcon(this.canvas.width / 2 - 60, 200, '#4CAF50', Direction.UP);
        this.drawTankIcon(this.canvas.width / 2, 200, '#F44336', Direction.UP);
        this.drawTankIcon(this.canvas.width / 2 + 60, 200, '#FFEB3B', Direction.UP);

        // 开始提示
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '20px "Courier New", monospace';
        this.ctx.fillText('按 ENTER 或 空格 开始游戏', this.canvas.width / 2, 320);

        // 操作说明
        this.ctx.fillStyle = '#888';
        this.ctx.font = '14px "Courier New", monospace';
        this.ctx.fillText('WASD/方向键 移动 | 空格 射击 | P 暂停', this.canvas.width / 2, 380);
        this.ctx.fillText('R 重新开始', this.canvas.width / 2, 400);

        this.frameCount++;
    }

    /**
     * 渲染坦克图标 (用于菜单)
     */
    drawTankIcon(x, y, color, direction) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x - 15, y - 15, 30, 30);

        // 炮管
        this.ctx.fillStyle = '#333';
        if (direction === Direction.UP) {
            this.ctx.fillRect(x - 3, y - 25, 6, 15);
        } else if (direction === Direction.DOWN) {
            this.ctx.fillRect(x - 3, y + 10, 6, 15);
        } else if (direction === Direction.LEFT) {
            this.ctx.fillRect(x - 25, y - 3, 15, 6);
        } else {
            this.ctx.fillRect(x + 10, y - 3, 15, 6);
        }
    }

    /**
     * 渲染地图
     * @param {Level} level - 关卡对象
     */
    renderMap(level) {
        const ctx = this.ctx;

        for (let y = 0; y < level.height; y++) {
            for (let x = 0; x < level.width; x++) {
                const tile = level.getTile(x, y);
                const px = x * TILE_SIZE;
                const py = y * TILE_SIZE;

                switch (tile) {
                    case TileType.BRICK:
                        this.drawBrick(px, py);
                        break;
                    case TileType.STEEL:
                        this.drawSteel(px, py);
                        break;
                    case TileType.WATER:
                        this.drawWater(px, py);
                        break;
                    case TileType.GRASS:
                        this.drawGrass(px, py);
                        break;
                    case TileType.BASE:
                        this.drawBase(px, py);
                        break;
                    case TileType.SPAWN:
                        // 出生点不渲染
                        break;
                }
            }
        }
    }

    /**
     * 绘制砖墙
     */
    drawBrick(x, y) {
        const ctx = this.ctx;

        // 砖墙基础色
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // 砖块纹理
        ctx.fillStyle = '#A0522D';
        ctx.fillRect(x + 1, y + 1, TILE_SIZE / 2 - 2, TILE_SIZE / 2 - 2);
        ctx.fillRect(x + TILE_SIZE / 2 + 1, y + TILE_SIZE / 2 + 1, TILE_SIZE / 2 - 2, TILE_SIZE / 2 - 2);

        // 砖缝
        ctx.fillStyle = '#5D3A1A';
        ctx.fillRect(x + TILE_SIZE / 2 - 1, y, 2, TILE_SIZE);
        ctx.fillRect(x, y + TILE_SIZE / 2 - 1, TILE_SIZE, 2);
    }

    /**
     * 绘制钢铁墙
     */
    drawSteel(x, y) {
        const ctx = this.ctx;

        // 钢铁基础色
        ctx.fillStyle = '#708090';
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // 金属光泽
        ctx.fillStyle = '#A9A9A9';
        ctx.fillRect(x + 2, y + 2, TILE_SIZE - 4, TILE_SIZE - 4);

        // 十字标记
        ctx.fillStyle = '#4A4A4A';
        ctx.fillRect(x + TILE_SIZE / 2 - 2, y + 4, 4, TILE_SIZE - 8);
        ctx.fillRect(x + 4, y + TILE_SIZE / 2 - 2, TILE_SIZE - 8, 4);
    }

    /**
     * 绘制水域
     */
    drawWater(x, y) {
        const ctx = this.ctx;

        ctx.fillStyle = '#1E90FF';
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // 水波纹动画
        const wave = Math.sin(this.frameCount * 0.1 + x * 0.1) * 3;
        ctx.fillStyle = '#4169E1';
        ctx.fillRect(x + 5 + wave, y + 10, 10, 3);
        ctx.fillRect(x + 20 + wave, y + 25, 10, 3);
    }

    /**
     * 绘制草地
     */
    drawGrass(x, y) {
        const ctx = this.ctx;

        // 草地底色
        ctx.fillStyle = '#228B22';
        ctx.fillRect(x, y, TILE_SIZE, TILE_SIZE);

        // 草丛纹理
        ctx.fillStyle = '#32CD32';
        for (let i = 0; i < 5; i++) {
            const gx = x + 5 + (i * 7);
            const gy = y + TILE_SIZE - 5;
            ctx.fillRect(gx, gy - 10, 3, 10);
        }
    }

    /**
     * 绘制基地
     */
    drawBase(x, y) {
        const ctx = this.ctx;

        // 基地底色
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(x + 5, y + 5, TILE_SIZE - 10, TILE_SIZE - 10);

        // 旗帜
        ctx.fillStyle = '#FF4500';
        ctx.fillRect(x + TILE_SIZE / 2 - 2, y + 5, 4, TILE_SIZE - 10);

        // 旗子
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.moveTo(x + TILE_SIZE / 2 + 2, y + 5);
        ctx.lineTo(x + TILE_SIZE - 5, y + 12);
        ctx.lineTo(x + TILE_SIZE / 2 + 2, y + 19);
        ctx.fill();
    }

    /**
     * 渲染坦克
     * @param {Tank} tank - 坦克对象
     */
    renderTank(tank) {
        const ctx = this.ctx;
        const x = tank.x;
        const y = tank.y;
        const size = TILE_SIZE;

        // 坦克主体颜色
        const color = tank.getColor ? tank.getColor() : '#4CAF50';
        ctx.fillStyle = color;

        // 坦克底座
        ctx.fillRect(x + 4, y + 4, size - 8, size - 8);

        // 履带
        ctx.fillStyle = '#333';
        ctx.fillRect(x, y + 2, 6, size - 4);
        ctx.fillRect(x + size - 6, y + 2, 6, size - 4);

        // 履带纹理
        ctx.fillStyle = '#555';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(x + 1, y + 4 + i * 9, 4, 5);
            ctx.fillRect(x + size - 5, y + 4 + i * 9, 4, 5);
        }

        // 炮塔
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 4, 0, Math.PI * 2);
        ctx.fill();

        // 炮管
        ctx.fillStyle = '#333';
        const dir = tank.direction;
        const centerX = x + size / 2;
        const centerY = y + size / 2;

        if (dir === Direction.UP) {
            ctx.fillRect(centerX - 3, y, 6, size / 2 + 5);
        } else if (dir === Direction.DOWN) {
            ctx.fillRect(centerX - 3, centerY, 6, size / 2 + 5);
        } else if (dir === Direction.LEFT) {
            ctx.fillRect(x, centerY - 3, size / 2 + 5, 6);
        } else {
            ctx.fillRect(centerX, centerY - 3, size / 2 + 5, 6);
        }
    }

    /**
     * 渲染子弹
     * @param {Bullet} bullet - 子弹对象
     */
    renderBullet(bullet) {
        const ctx = this.ctx;

        const color = bullet.getColor ? bullet.getColor() : '#FFEB3B';
        ctx.fillStyle = color;

        // 子弹主体
        ctx.beginPath();
        ctx.arc(bullet.x, bullet.y, 4, 0, Math.PI * 2);
        ctx.fill();

        // 子弹光晕
        ctx.fillStyle = '#FFF';
        ctx.beginPath();
        ctx.arc(bullet.x, bullet.y, 2, 0, Math.PI * 2);
        ctx.fill();
    }

    /**
     * 渲染爆炸效果
     * @param {Object} explosion - 爆炸效果对象
     */
    renderExplosion(explosion) {
        const ctx = this.ctx;
        const progress = explosion.frame / explosion.maxFrames;

        const radius = 5 + progress * 25;
        const alpha = 1 - progress;

        // 外圈
        ctx.fillStyle = `rgba(255, 100, 0, ${alpha})`;
        ctx.beginPath();
        ctx.arc(explosion.x, explosion.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // 内圈
        ctx.fillStyle = `rgba(255, 200, 0, ${alpha})`;
        ctx.beginPath();
        ctx.arc(explosion.x, explosion.y, radius * 0.6, 0, Math.PI * 2);
        ctx.fill();

        // 中心
        ctx.fillStyle = `rgba(255, 255, 200, ${alpha})`;
        ctx.beginPath();
        ctx.arc(explosion.x, explosion.y, radius * 0.3, 0, Math.PI * 2);
        ctx.fill();
    }

    /**
     * 渲染暂停覆盖层
     */
    renderPauseOverlay() {
        const ctx = this.ctx;

        // 半透明背景
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 暂停文字
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 36px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('游戏暂停', this.canvas.width / 2, this.canvas.height / 2 - 20);

        ctx.font = '18px "Courier New", monospace';
        ctx.fillText('按 P 继续游戏', this.canvas.width / 2, this.canvas.height / 2 + 20);
    }

    /**
     * 渲染关卡完成
     * @param {number} level - 关卡号
     */
    renderLevelComplete(level) {
        const ctx = this.ctx;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        ctx.fillStyle = '#4CAF50';
        ctx.font = 'bold 36px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`第 ${level} 关完成!`, this.canvas.width / 2, this.canvas.height / 2);
    }

    /**
     * 渲染游戏结束
     * @param {number} score - 最终分数
     */
    renderGameOver(score) {
        const ctx = this.ctx;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        ctx.fillStyle = '#e94560';
        ctx.font = 'bold 42px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('GAME OVER', this.canvas.width / 2, this.canvas.height / 2 - 40);

        ctx.fillStyle = '#fff';
        ctx.font = '24px "Courier New", monospace';
        ctx.fillText(`最终分数: ${score}`, this.canvas.width / 2, this.canvas.height / 2 + 10);

        ctx.font = '16px "Courier New", monospace';
        ctx.fillStyle = '#888';
        ctx.fillText('按 Enter 或 R 重新开始', this.canvas.width / 2, this.canvas.height / 2 + 50);
    }

    /**
     * 渲染胜利画面
     * @param {number} score - 最终分数
     */
    renderVictory(score) {
        const ctx = this.ctx;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.85)';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // 彩虹色标题
        const hue = (this.frameCount * 2) % 360;
        ctx.fillStyle = `hsl(${hue}, 80%, 60%)`;
        ctx.font = 'bold 42px "Courier New", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('恭喜通关!', this.canvas.width / 2, this.canvas.height / 2 - 40);

        ctx.fillStyle = '#FFD700';
        ctx.font = '24px "Courier New", monospace';
        ctx.fillText(`最终分数: ${score}`, this.canvas.width / 2, this.canvas.height / 2 + 10);

        ctx.fillStyle = '#888';
        ctx.font = '16px "Courier New", monospace';
        ctx.fillText('按 Enter 或 R 重新开始', this.canvas.width / 2, this.canvas.height / 2 + 50);

        this.frameCount++;
    }
}
