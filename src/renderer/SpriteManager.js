/**
 * SpriteManager - Battle City (1985) 精灵图管理器
 * 使用单张 Miscellaneous.png (128x128格, 每格8x8像素)
 * 布局参考 Spriters-Resource Battle City
 */

export class SpriteManager {
    constructor(ctx) {
        this.ctx = ctx;
        this.sprite = null;
        this.loaded = false;
        this.T = 8;  // 每格8像素

        // 精灵图布局 (128x128格, 每格8x8像素)
        // 行0-3: 玩家坦克 (4方向)
        // 行4-7: 敌方轻型坦克 (灰)
        // 行8-11: 敌方速度坦克 (蓝)
        // 行12-15: 敌方中型坦克 (绿)
        // 行16-19: 敌方重型坦克 (深蓝)
        // 行20-23: 红色闪烁坦克
        // 行24-31: 更多坦克变体
        // 行32-35: 地形 (砖/钢/水/森林/冰)
        // 行36-39: 基地相关
        // 行40-47: 道具
        // 行48-55: 子弹
        // 行56-63: 爆炸
        // 行64+: HUD/字体/其他
    }

    async load() {
        try {
            const img = new Image();
            await new Promise((resolve, reject) => {
                img.onload = resolve;
                img.onerror = reject;
                img.src = './src/assets/Miscellaneous.png';
            });
            this.sprite = img;
            this.loaded = true;
            console.log('Sprite loaded:', img.width, 'x', img.height);
        } catch (e) {
            console.warn('Sprite load failed, falling back to fillRect:', e);
            this.loaded = false;
        }
    }

    /**
     * 绘制精灵
     */
    draw(col, row, x, y, w = 8, h = 8) {
        if (!this.sprite) return;
        this.ctx.drawImage(
            this.sprite,
            col * this.T, row * this.T, w, h,
            x, y, w, h
        );
    }

    /**
     * 绘制2x2格 (16x16)
     */
    draw2x2(col, row, x, y) {
        this.draw(col, row, x, y, 16, 16);
    }

    /**
     * 绘制4x4格 (32x32)
     */
    draw4x4(col, row, x, y) {
        this.draw(col, row, x, y, 32, 32);
    }

    // ========== 坦克绘制 ==========

    /**
     * 绘制玩家坦克 (16x16, 4方向)
     */
    drawPlayerTank(x, y, dir, frame = 0) {
        if (!this.loaded) return false;
        // 玩家坦克: 行0-3, 每行4个方向帧
        const baseRow = 0;
        const row = baseRow + (frame % 2);
        const col = dir;
        this.draw2x2(col, row, x, y);
        return true;
    }

    /**
     * 绘制敌方坦克 (16x16, 4方向)
     */
    drawEnemyTank(x, y, type, dir, frame = 0, isFlashing = false) {
        if (!this.loaded) return false;
        // 敌方坦克:
        // type 0: 行4-5 (轻型/灰)
        // type 1: 行8-9 (速度/蓝)
        // type 2: 行12-13 (中型/绿)
        // type 3: 行16-17 (重型/深蓝)
        // type 4: 行20-21 (红色闪烁)
        const rowMap = [4, 8, 12, 16, 20];
        const baseRow = rowMap[type] || 4;
        const row = baseRow + (frame % 2);
        const col = dir;
        this.draw2x2(col, row, x, y);
        return true;
    }

    // ========== 地形绘制 ==========

    /**
     * 绘制地形 (16x16)
     * tileType: 0=空, 1=砖, 2=钢, 3=水, 4=森林, 5=冰
     */
    drawTile(x, y, tileType) {
        if (!this.loaded) return false;
        // 地形在行32开始
        // 根据实际布局调整
        const layout = {
            0: [0, 32],   // 空地
            1: [1, 32],   // 砖墙
            2: [2, 32],   // 钢铁
            3: [3, 32],   // 水
            4: [0, 33],   // 森林
            5: [1, 33],   // 冰
        };
        const pos = layout[tileType];
        if (!pos) return false;
        this.draw2x2(pos[0], pos[1], x, y);
        return true;
    }

    /**
     * 绘制砖墙8x8子块
     */
    drawBrickSubBlock(x, y, subIdx) {
        if (!this.loaded) return false;
        // 砖墙在行32列1, 每个8x8子块
        const sx = 1 * 16 + (subIdx % 2) * 8;
        const sy = 32 * 8 + (subIdx < 2 ? 0 : 8);
        this.draw(sx / 8, sy / 8, x, y, 8, 8);
        return true;
    }

    // ========== 子弹绘制 ==========

    /**
     * 绘制子弹 (8x8)
     */
    drawBullet(x, y, isPlayer = true) {
        if (!this.loaded) return false;
        // 子弹在行48
        // 玩家子弹=列0, 敌人子弹=列1
        const col = isPlayer ? 0 : 1;
        this.draw(col, 48, x - 4, y - 4, 8, 8);
        return true;
    }

    // ========== 爆炸绘制 ==========

    /**
     * 绘制爆炸
     */
    drawExplosion(x, y, frame = 0, type = 'normal') {
        if (!this.loaded) return false;
        const maxFrames = type === 'base' ? 30 : 20;

        if (type === 'base') {
            // 基地爆炸: 32x32, 行56-57
            const frameIdx = Math.min(2, Math.floor(frame / 10));
            this.draw4x4(frameIdx, 56, x - 16, y - 16);
        } else {
            // 普通爆炸: 16x16, 行60-61
            const frameIdx = Math.min(5, Math.floor(frame / (maxFrames / 6)));
            this.draw2x2(frameIdx, 60, x - 8, y - 8);
        }
        return true;
    }

    // ========== 道具绘制 ==========

    /**
     * 绘制道具 (16x16)
     * type: 0=星星, 1=炸弹, 2=时钟, 3=头盔, 4=铲子, 5=坦克
     */
    drawPowerup(x, y, type) {
        if (!this.loaded) return false;
        // 道具在行40-43
        const col = type % 4;
        const row = 40 + Math.floor(type / 4);
        this.draw2x2(col, row, x, y);
        return true;
    }

    // ========== 基地绘制 ==========

    /**
     * 绘制基地 (16x16, 但显示区域24x24)
     */
    drawBase(x, y, isSteel = false) {
        if (!this.loaded) return false;
        // 基地在行36-37
        const row = isSteel ? 37 : 36;
        this.draw2x2(0, row, x, y);
        return true;
    }

    // ========== HUD绘制 ==========

    /**
     * 绘制小坦克图标 (8x8)
     */
    drawMiniTank(x, y) {
        if (!this.loaded) return false;
        // HUD坦克在行64
        this.draw(0, 64, x, y, 8, 8);
        return true;
    }

    /**
     * 绘制数字 (8x8)
     */
    drawNumber(num, x, y) {
        if (!this.loaded || num < 0 || num > 9) return false;
        // 数字在行70
        this.draw(num, 70, x, y, 8, 8);
        return true;
    }

    /**
     * 绘制字母 (8x8)
     */
    drawChar(char, x, y) {
        if (!this.loaded) return false;
        // A-Z在行65-69, 0-9在行70
        const charMap = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const idx = charMap.indexOf(char.toUpperCase());
        if (idx === -1) return false;
        const row = idx < 10 ? 70 : 65 + Math.floor((idx - 10) / 4);
        const col = idx < 10 ? idx : (idx - 10) % 4;
        this.draw(col, row, x, y, 8, 8);
        return true;
    }

    /**
     * 绘制旗帜
     */
    drawFlag(x, y) {
        if (!this.loaded) return false;
        // 旗帜在行38
        this.draw2x2(0, 38, x, y);
        return true;
    }

    /**
     * 绘制"I"标记
     */
    drawI(x, y) {
        if (!this.loaded) return false;
        this.draw(2, 70, x, y, 8, 8);  // 假设在行70列2
        return true;
    }

    /**
     * 绘制"-"分隔符
     */
    drawDash(x, y) {
        if (!this.loaded) return false;
        this.draw(1, 70, x, y, 8, 8);  // 假设在行70列1
        return true;
    }
}
