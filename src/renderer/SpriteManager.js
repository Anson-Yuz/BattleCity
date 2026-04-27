/**
 * SpriteManager - Battle City (1985) 精灵图管理器
 * 基于实际图片尺寸 (1024x512, 64x64, 8x8, 400x256)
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

            this.loaded = true;
            console.log('All sprites loaded successfully');
        } catch (e) {
            console.warn('Sprite load failed, falling back to fillRect:', e);
            this.loaded = false;
        }
    }

    /**
     * 基础绘制裁剪方法
     */
    drawSprite(img, sx, sy, sw, sh, dx, dy, dw, dh) {
        if (!img) return;
        this.ctx.drawImage(img, sx, sy, sw, sh, dx, dy, dw, dh);
    }

    // ========== 坦克绘制 ==========
    // Tanks.png (1024x512) - 每格16x16像素, 64列×32行

    drawPlayerTank(x, y, dir, frame = 0) {
        if (!this.loaded) return false;
        const img = this.sprites.tanks;
        const T = 16;

        // Tanks.png 分析:
        // 行0: 玩家坦克 - col 0=左, 1=上, 2=右, 3=下 (每方向16像素)
        // 行1: 轻型敌人(灰)
        // 行2: 速度敌人(蓝)
        // 行3: 中型敌人(绿)
        // 行4: 重型敌人(深蓝)
        // 行5: 红色闪烁敌人

        const row = 0;
        // 每4列一个方向的动画帧
        const col = dir * 4 + (frame % 2);

        this.drawSprite(img, col * T, row * T, T, T, x, y, T, T);
        return true;
    }

    drawEnemyTank(x, y, type, dir, frame = 0, isFlashing = false) {
        if (!this.loaded) return false;
        const img = this.sprites.tanks;
        const T = 16;

        // 敌方坦克从行1开始
        // type 0: 行1 (轻型/灰)
        // type 1: 行2 (速度/蓝)
        // type 2: 行3 (中型/绿)
        // type 3: 行4 (重型/深蓝)
        // type 4: 行5 (红色闪烁)
        const row = 1 + type;
        const col = dir * 4 + (frame % 2);

        this.drawSprite(img, col * T, row * T, T, T, x, y, T, T);
        return true;
    }

    // ========== 地形绘制 ==========
    // Ground.png (64x64) - 4列×4行, 每格16x16

    drawTile(x, y, type) {
        if (!this.loaded) return false;
        const img = this.sprites.ground;
        const T = 16;

        // Ground.png 布局 (4列×4行):
        // 行0: col0=空地, col1=砖墙, col2=钢铁, col3=水1
        // 行1: col0=森林, col1=冰, col2=?, col3=水2
        // 行2-3: 更多变体
        const layout = {
            0: [0, 0],  // 空地
            1: [1, 0],  // 砖墙
            2: [2, 0],  // 钢铁
            3: [3, 0],  // 水(第一帧)
            4: [1, 1],  // 森林 (在行1列0，但这与砖墙冲突，需要调整)
            5: [0, 1],  // 冰 (在行1列1)
        };

        // 简化：直接用列索引
        // 空地=0, 砖墙=1, 钢铁=2, 水=3, 森林=0(需错开), 冰=1(需错开)
        // 实际上根据观察:
        // col0=row0=空, col1=row0=砖, col2=row0=钢, col3=row0=水
        // row1的布局需要观察图片确认

        // 暂时用简化映射，之后根据实际图片调整
        let col = type;
        let row = 0;
        if (type === 4) { col = 0; row = 1; } // 森林
        if (type === 5) { col = 1; row = 1; } // 冰

        this.drawSprite(img, col * T, row * T, T, T, x, y, T, T);
        return true;
    }

    // ========== 砖墙子块绘制 ==========

    drawBrickSubBlock(x, y, subIdx) {
        if (!this.loaded) return false;
        const img = this.sprites.ground;
        const B = 8; // 8x8子块

        // Ground.png 砖墙在 (1, 0)，每个砖墙16x16由4个8x8组成
        // (1,0) = sx=16, sy=0
        const sx = 16 + (subIdx % 2) * B;
        const sy = (subIdx < 2) ? 0 : B;

        this.drawSprite(img, sx, sy, B, B, x, y, B, B);
        return true;
    }

    // ========== 子弹绘制 ==========
    // Bullet.png (8x8) - 8x8像素

    drawBullet(x, y, isPlayer = true) {
        if (!this.loaded) return false;
        const img = this.sprites.bullet;

        // 绘制4x4像素碰撞箱
        this.drawSprite(img, 0, 0, 8, 8, x - 2, y - 2, 4, 4);
        return true;
    }

    // ========== 爆炸绘制 ==========
    // General-Sprites.png (400x256) - 25列×16行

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

    drawPowerup(x, y, type, frame = 0) {
        if (!this.loaded) return false;
        const img = this.sprites.general;
        const T = 16;

        // 道具在行1, 列0-5
        const col = type;
        const row = 1;

        this.drawSprite(img, col * T, row * T, T, T, x, y, T, T);
        return true;
    }

    // ========== 基地绘制 ==========

    drawBase(x, y, isSteel = false) {
        if (!this.loaded) return false;
        const img = this.sprites.general;
        const T = 16;

        // 基地在行2, 列? - 需要根据实际图片确认
        // 暂时用行2 列0-1
        const col = isSteel ? 1 : 0;

        this.drawSprite(img, col * T, 2 * T, T, T, x, y, T, T);
        return true;
    }

    // ========== HUD图标绘制 ==========

    drawMiniTank(x, y, isPlayer = true) {
        if (!this.loaded) return false;
        const img = this.sprites.tanks;
        const T = 16;

        // 玩家小坦克在行0 列0
        this.drawSprite(img, 0, 0, T, T, x, y, T, T);
        return true;
    }

    drawMiniEnemy(x, y) {
        if (!this.loaded) return false;
        const img = this.sprites.tanks;
        const T = 16;

        // 敌方小坦克在行1 列0
        this.drawSprite(img, 0, T, T, T, x, y, T, T);
        return true;
    }

    drawFlag(x, y) {
        if (!this.loaded) return false;
        const img = this.sprites.general;
        const T = 16;

        // 旗帜在行2
        this.drawSprite(img, 2 * T, 2 * T, T, T, x, y, T, T);
        return true;
    }
}
