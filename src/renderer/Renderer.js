/**
 * 渲染器 - 转发给Game内部渲染
 */
export class Renderer {
    constructor(canvas, spriteManager) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.spriteManager = spriteManager;
    }
}

// 坦克颜色常量 - 按 tank-ui-designs-v2.html 设计
export const PLAYER_COLORS = {
    NORMAL: '#c19a6b',   // 沙漠沙色 - 主要颜色
    GOLD: '#daa520',     // 金色 - 特殊状态
    DARK: '#8b7355'      // 深色 - 变体
};

export const ENEMY_COLORS = {
    NORMAL: '#888888',   // 复古灰 - 统一颜色
    VARIANT: '#666666'   // 深灰 - 变体
};