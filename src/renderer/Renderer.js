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
