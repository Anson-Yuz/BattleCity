/**
 * 渲染器 - 简化版，因为Game.js已经包含渲染逻辑
 */
export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }
}
