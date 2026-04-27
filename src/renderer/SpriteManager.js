/**
 * SpriteManager - Battle City (1985) 精灵图管理器
 * 基于实际图片尺寸分析生成精确坐标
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
            this.sprites.tanks = await loadImage('./src/assets/Tanks.png');
            this.sprites.ground = await loadImage('./src/assets/Ground.png');
            this.sprites.bullet = await loadImage('./src/assets/Bullet.png');
            this.sprites.general = await loadImage('./src/assets/General-Sprites.png');

            // 验证所有图片加载成功
            for (const [name, img] of Object.entries(this.sprites)) {
                if (!img.width || !img.height) {
                    throw new Error(`${name} has invalid dimensions`);
                }
            }

            this.loaded = true;
            console.log('All sprites loaded successfully');
        } catch (e) {
            console.warn('Sprite load failed, falling back to fillRect:', e);
            this.loaded = false;
        }
    }

    /**
     * 绘制裁剪的精灵
     */
    drawSprite(img, sx, sy, sw, sh, dx, dy, dw, dh) {
        if (!img) return;
        this.ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    }

    // ========== 坦克绘制 ==========

    /**
     * Tanks.png (256x256) - 16x16像素坦克，16列×16行
     * 行0-1: 玩家坦克(橙黄色)
     * 行2-3: 敌方轻型(灰色)
     * 行4-5: 敌方速度型(蓝色)
     * 行6-7: 敌方中型(绿色)
     * 行8-9: 敌方重型(深蓝色)
     * 行10-11: 红色闪烁坦克
     * 行12-15: 变体/特殊
     */
    drawPlayerTank(x, y, dir, frame = 0) {
        if (!this.loaded) return false;
        const img = this.sprites.tanks;
        const T = 16;

        // 玩家坦克: 行0-1, 每行16个方向变体
        // 列0-3: 上, 右, 下, 左 (帧0)
        // 列4-7: 上, 右, 下, 左 (帧1 - 履带动画)
        const row = frame % 2;
        const col = dir; // 0=上, 1=右, 2=下, 3=左

        this.drawSprite(img, col * T, row * T, T, T, x, y, T, T);
        return true;
    }

    drawEnemyTank(x, y, type, dir, frame = 0, isFlashing = false) {
        if (!this.loaded) return false;
        const img = this.sprites.tanks;
        const T = 16;

        // 敌方坦克: 每类型占2行
        // type 0: 行2-3 (轻型/灰)
        // type 1: 行4-5 (速度型/蓝)
        // type 2: 行6-7 (中型/绿)
        // type 3: 行8-9 (重型/深蓝)
        // type 4: 行10-11 (红色闪烁)
        const baseRow = 2 + type * 2;
        const row = baseRow + (frame % 2);
        const col = dir;

        this.drawSprite(img, col * T, row * T, T, T, x, y, T, T);
        return true;
    }

    // ========== 地形绘制 ==========

    /**
     * Ground.png (128x64) - 16x16像素地形，8列×4行
     * 行0: [空地, 砖墙, 钢铁, 水1, 冰, 森林, 水2, 变体]
     * 行1: 更多变体
     * 行2-3: 装饰/变体
     */
    drawTile(x, y, type) {
        if (!this.loaded) return false;
        const img = this.sprites.ground;
        const T = 16;

        // Ground.png 布局 (根据观察)
        const layout = {
            0: [0, 0],  // 空地
            1: [1, 0],  // 砖墙
            2: [2, 0],  // 钢铁
            3: [3, 0],  // 水(第一帧)
            4: [4, 0],  // 冰
            5: [5, 0],  // 森林
        };

        const pos = layout[type];
        if (!pos) return false;

        this.drawSprite(img, pos[0] * T, pos[1] * T, T, T, x, y, T, T);
        return true;
    }

    // ========== 子弹绘制 ==========

    /**
     * Bullet.png (64x16) - 8x8像素子弹，8列×2行
     * 行0: 玩家子弹(黄色)
     * 行1: 敌方子弹(白色)
     */
    drawBullet(x, y, isPlayer = true) {
        if (!this.loaded) return false;
        const img = this.sprites.bullet;
        const B = 8;

        const row = isPlayer ? 0 : 1;
        const col = 0; // 简化为只用第一列

        // 绘制4x4像素碰撞箱
        this.drawSprite(img, col * B, row * B, B, B, x - 2, y - 2, 4, 4);
        return true;
    }

    // ========== 砖墙子块绘制 ==========

    /**
     * 绘制砖墙8x8子块
     * Ground.png 砖墙在 (1, 0)，每个砖墙16x16包含4个8x8子块
     * subIdx: 0=左上, 1=右上, 2=左下, 3=右下
     */
    drawBrickSubBlock(x, y, subIdx) {
        if (!this.loaded) return false;
        const img = this.sprites.ground;
        const B = 8;

        // Ground.png 砖墙: (1, 0) = sx=16, sy=0
        // 子块位置计算
        // subIdx 0: sx=16, sy=0 (左上)
        // subIdx 1: sx=24, sy=0 (右上)
        // subIdx 2: sx=16, sy=8 (左下)
        // subIdx 3: sx=24, sy=8 (右下)
        const sx = 16 + (subIdx % 2) * B;
        const sy = (subIdx < 2) ? 0 : B;

        this.drawSprite(img, sx, sy, B, B, x, y, B, B);
        return true;
    }

    // ========== 爆炸绘制 ==========

    /**
     * General-Sprites.png (128x112) - 16x16像素，8列×7行
     * 行0: 爆炸动画 (6帧 + 空白 = 8列)
     * 行1: 道具 (星星,炸弹,时钟,头盔,铲子,坦克,?,?)
     * 行2: 旗帜, 基地, 老鹰
     * 行3-6: 更多精灵
     */
    drawExplosion(x, y, frame = 0, type = 'normal') {
        if (!this.loaded) return false;
        const img = this.sprites.general;
        const T = 16;

        // 爆炸动画6帧 (行0, 列0-5)
        const maxFrames = type === 'base' ? 30 : 20;
        const frameIdx = Math.min(5, Math.floor(frame / (maxFrames / 6)));

        // 爆炸居中绘制 (16x16)
        this.drawSprite(img, frameIdx * T, 0, T, T, x - 8, y - 8, T, T);
        return true;
    }

    // ========== 道具绘制 ==========

    /**
     * 道具类型: 0=星星, 1=炸弹, 2=时钟, 3=头盔, 4=铲子, 5=坦克
     */
    drawPowerup(x, y, type, frame = 0) {
        if (!this.loaded) return false;
        const img = this.sprites.general;
        const T = 16;

        // 道具在行1
        const col = type;

        this.drawSprite(img, col * T, T, T, T, x, y, T, T);
        return true;
    }

    // ========== 基地绘制 ==========

    /**
     * 基地在 General-Sprites.png 行2
     * 列5: 普通基地
     * 列6: 钢铁基地
     */
    drawBase(x, y, isSteel = false) {
        if (!this.loaded) return false;
        const img = this.sprites.general;
        const T = 16;

        const col = isSteel ? 6 : 5;

        this.drawSprite(img, col * T, 2 * T, T, T, x, y, T, T);
        return true;
    }

    // ========== HUD图标绘制 ==========

    /**
     * 绘制小坦克图标 (用于HUD生命显示)
     */
    drawMiniTank(x, y, isPlayer = true) {
        if (!this.loaded) return false;
        const img = this.sprites.tanks;
        const T = 16;

        // 玩家小坦克在 Tanks.png 行0 列0
        this.drawSprite(img, 0, 0, T, T, x, y, T, T);
        return true;
    }

    /**
     * 绘制敌人图标 (用于HUD)
     */
    drawMiniEnemy(x, y) {
        if (!this.loaded) return false;
        const img = this.sprites.tanks;
        const T = 16;

        // 敌方小坦克在 Tanks.png 行2 列0
        this.drawSprite(img, 0, 2 * T, T, T, x, y, T, T);
        return true;
    }

    /**
     * 旗帜图标
     */
    drawFlag(x, y) {
        if (!this.loaded) return false;
        const img = this.sprites.general;
        const T = 16;

        // 旗帜在行2 列0-1
        this.drawSprite(img, 0, 2 * T, T, T, x, y, T, T);
        return true;
    }
}
