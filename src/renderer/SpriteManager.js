/**
 * SpriteManager - Battle City (1985) 精灵图管理器
 * 使用单张 Miscellaneous.png (1024x1024, 64x64格, 每格16x16像素)
 */

export class SpriteManager {
    constructor(ctx) {
        this.ctx = ctx;
        this.sprites = {};
        this.loaded = false;
    }

    async load() {
        const loadImage = (src) => new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => { console.log('Sprite loaded:', src, img.width, 'x', img.height); resolve(img); };
            img.onerror = (e) => { console.error('Sprite failed:', src, e); reject(e); };
            img.src = src;
        });

        try {
            console.log('Starting sprite load...');
            this.sprites.misc = await loadImage('./src/assets/Miscellaneous.png');
            this.loaded = true;
            console.log('Sprite loaded successfully');
        } catch (e) {
            console.warn('Sprite load failed, falling back to fillRect:', e);
            this.loaded = false;
        }
    }

    /**
     * 基础绘制方法
     * @param {number} col - 列索引
     * @param {number} row - 行索引
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     * @param {number} w - 目标宽 (默认16)
     * @param {number} h - 目标高 (默认16)
     */
    draw(col, row, x, y, w = 16, h = 16) {
        if (!this.loaded) return;
        const T = 16;
        this.ctx.drawImage(this.sprites.misc, col * T, row * T, w, h, x, y, w, h);
    }

    // ========== 坦克绘制 ==========
    // Miscellaneous.png 布局 (根据实际spriters-resource分析)

    /**
     * 绘制玩家坦克
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     * @param {number} dir - 方向 0=上, 1=右, 2=下, 3=左
     * @param {number} frame - 动画帧 0-1
     */
    drawPlayerTank(x, y, dir, frame = 0) {
        if (!this.loaded) return false;
        // 玩家坦克: 假设在行0-3
        // 每行4个方向，每方向2帧动画
        const row = frame;
        const col = dir;
        this.draw(col, row, x, y);
        return true;
    }

    /**
     * 绘制敌方坦克
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     * @param {number} type - 敌人类型 0=轻型, 1=速度, 2=中型, 3=重型, 4=红色闪烁
     * @param {number} dir - 方向 0=上, 1=右, 2=下, 3=左
     * @param {number} frame - 动画帧 0-1
     * @param {boolean} isFlashing - 是否红色闪烁
     */
    drawEnemyTank(x, y, type, dir, frame = 0, isFlashing = false) {
        if (!this.loaded) return false;
        // 敌方坦克: 从行4开始
        // 轻型=行4, 速度=行8, 中型=行12, 重型=行16, 红=行20
        const baseRow = 4 + type * 4;
        const row = baseRow + frame;
        const col = dir;
        this.draw(col, row, x, y);
        return true;
    }

    // ========== 地形绘制 ==========

    /**
     * 绘制地形瓦片
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     * @param {number} tileType - 地形类型 0=空, 1=砖, 2=钢, 3=水, 4=森林, 5=冰
     */
    drawTile(x, y, tileType) {
        if (!this.loaded) return false;
        // 地形: 假设在行32开始
        // 空=行32列0, 砖=行32列1, 钢=行32列2, 水=行33列0, 森林=行33列1, 冰=行33列2
        const layout = {
            0: [0, 32],  // 空地
            1: [1, 32],  // 砖墙
            2: [2, 32],  // 钢铁
            3: [0, 33],  // 水
            4: [1, 33],  // 森林
            5: [2, 33],  // 冰
        };
        const pos = layout[tileType];
        if (!pos) return false;
        this.draw(pos[0], pos[1], x, y);
        return true;
    }

    /**
     * 绘制砖墙8x8子块
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     * @param {number} subIdx - 子块索引 0=左上, 1=右上, 2=左下, 3=右下
     */
    drawBrickSubBlock(x, y, subIdx) {
        if (!this.loaded) return false;
        const B = 8;
        // 砖墙在行32列1，从该位置裁剪8x8子块
        const sx = 1 * 16 + (subIdx % 2) * B;
        const sy = 32 * 16 + (subIdx < 2 ? 0 : B);
        this.ctx.drawImage(this.sprites.misc, sx, sy, B, B, x, y, B, B);
        return true;
    }

    // ========== 子弹绘制 ==========

    /**
     * 绘制子弹 (8x8)
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     * @param {boolean} isPlayer - true=玩家子弹, false=敌人子弹
     */
    drawBullet(x, y, isPlayer = true) {
        if (!this.loaded) return false;
        // 子弹: 假设在行48
        // 玩家子弹=行48列0, 敌人子弹=行48列1
        const col = isPlayer ? 0 : 1;
        const B = 8;
        // 绘制4x4碰撞箱
        this.ctx.drawImage(this.sprites.misc, col * 16, 48 * 16, B, B, x - 2, y - 2, 4, 4);
        return true;
    }

    // ========== 爆炸绘制 ==========

    /**
     * 绘制爆炸
     * @param {number} x - 中心X
     * @param {number} y - 中心Y
     * @param {number} frame - 当前帧
     * @param {string} type - 'normal' 或 'base'
     */
    drawExplosion(x, y, frame = 0, type = 'normal') {
        if (!this.loaded) return false;
        const T = 16;
        const maxFrames = type === 'base' ? 30 : 20;

        if (type === 'base') {
            // 基地爆炸: 32x32大图，从行52
            const frameIdx = Math.min(2, Math.floor(frame / 10));
            this.ctx.drawImage(this.sprites.misc, frameIdx * 32, 52 * 16, 32, 32, x - 16, y - 16, 32, 32);
        } else {
            // 普通爆炸: 16x16，6帧动画，从行56
            const frameIdx = Math.min(5, Math.floor(frame / (maxFrames / 6)));
            this.draw(frameIdx, 56, x - 8, y - 8);
        }
        return true;
    }

    // ========== 道具绘制 ==========

    /**
     * 绘制道具
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     * @param {number} type - 道具类型 0=星星, 1=炸弹, 2=时钟, 3=头盔, 4=铲子, 5=坦克
     */
    drawPowerup(x, y, type) {
        if (!this.loaded) return false;
        // 道具: 行40
        this.draw(type, 40, x, y);
        return true;
    }

    // ========== 基地绘制 ==========

    /**
     * 绘制基地 (24x24)
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     * @param {boolean} isSteel - true=钢铁基地
     */
    drawBase(x, y, isSteel = false) {
        if (!this.loaded) return false;
        // 基地: 行44
        // 普通基地=列0, 钢铁基地=列1
        const col = isSteel ? 1 : 0;
        // 24x24像素绘制
        this.ctx.drawImage(this.sprites.misc, col * 16, 44 * 16, 24, 24, x, y, 24, 24);
        return true;
    }

    // ========== HUD图标绘制 ==========

    /**
     * 绘制小坦克图标 (用于HUD生命显示)
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     */
    drawMiniTank(x, y) {
        if (!this.loaded) return false;
        // 假设玩家小坦克在行36
        this.draw(0, 36, x, y);
        return true;
    }

    /**
     * 绘制小敌人图标 (用于HUD)
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     */
    drawMiniEnemy(x, y) {
        if (!this.loaded) return false;
        // 假设敌人小图标在行37
        this.draw(0, 37, x, y);
        return true;
    }

    /**
     * 绘制旗帜图标
     * @param {number} x - 目标X
     * @param {number} y - 目标Y
     */
    drawFlag(x, y) {
        if (!this.loaded) return false;
        // 假设旗帜在行38
        this.draw(0, 38, x, y);
        return true;
    }
}
