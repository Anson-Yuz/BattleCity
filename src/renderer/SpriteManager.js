/**
 * Sprite管理器 - 加载并绘制所有FC原版精灵图
 * 素材来源: shinima/battle-city (General-Sprites.png, Miscellaneous.png)
 *           JustoSenka/BattleCity (Tanks.png)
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
            img.onload = () => { console.log('Sprite loaded:', src); resolve(img); };
            img.onerror = (e) => { console.error('Sprite failed:', src, e); reject(e); };
            img.src = src;
        });

        try {
            console.log('Starting sprite load...');
            this.sprites.misc = await loadImage('./src/assets/Miscellaneous.png');
            this.sprites.ground = await loadImage('./src/assets/Ground.png');
            this.sprites.tanks = await loadImage('./src/assets/Tanks.png');
            this.sprites.general = await loadImage('./src/assets/General-Sprites.png');
            this.sprites.bullet = await loadImage('./src/assets/Bullet.png');
            console.log('All sprites loaded successfully');
            // TEMPORARILY DISABLED: sprite coordinates need verification
            // this.loaded = true;
            this.loaded = false; // Force fallback until sprite coordinates are verified
        } catch (e) {
            console.warn('Sprite load failed, falling back to fillRect:', e);
            this.loaded = false;
        }
    }

    /**
     * 绘制地形砖块 (来自 Miscellaneous.png)
     * 分析结果: 行0=玩家坦克, 行1-4=敌人坦克, 行6-7=道具, 行8-11=爆炸, 行14-26=地形
     */
    drawTile(x, y, type) {
        if (!this.loaded) return false;
        const ctx = this.ctx;
        const T = 16;

        // Miscellaneous.png 布局 (256x439, 16x16每格 = 16列×27行)
        // 基于像素观察: 行5=砖钢水森林冰, 行6=水第二帧, 行7=?, 行8-?=爆炸/道具
        // 布局用 [col, row] 格式
        const miscLayout = {
            brick:     [0, 14],  // x=0, y=224
            steel:     [1, 14],  // x=16, y=224
            water1:    [2, 14],  // x=32, y=224
            water2:    [2, 15],  // x=32, y=240 (水动画帧2)
            forest:    [3, 14],  // x=48, y=224
            ice:       [4, 14],  // x=64, y=224
            base:      [5, 14],  // x=80, y=224
            baseSteel: [6, 14],  // x=96, y=224
        };

        let src = null;
        if (this.sprites.misc) {
            const m = miscLayout[type];
            if (m) {
                src = { img: this.sprites.misc, sx: m[0]*T, sy: m[1]*T, w: T, h: T };
            }
        }

        if (src) {
            ctx.drawImage(src.img, src.sx, src.sy, src.w, src.h, x, y, T, T);
            return true;
        }
        return false;
    }

    /**
     * 绘制坦克
     * Tanks.png: 1024x512, 每坦克32x32, 排列成32列×16行
     * 按类型和方向查找sprite位置
     */
    drawTank(x, y, type, dir, frame = 0, isPlayer = false) {
        if (!this.loaded || !this.sprites.tanks) return false;
        const ctx = this.ctx;
        const T = 16;

        // Tanks.png 分析: 1024/32=32列, 512/32=16行
        // 行0: 玩家坦克4方向 (缓动+履带动画), 行1-4: 敌人4类型×4方向
        // 列排列: 每个坦克占4列(对应4个方向/帧)
        const TILE_LARGE = 32;

        // 根据观察 Tanks.png 的实际布局
        // 玩家坦克: 第0行, 敌人依次在后续行
        // 方向顺序(推测): 上=0, 右=1, 下=2, 左=3
        let row = 0;
        if (!isPlayer) {
            // 敌人类型: 0=Light灰, 1=Speed蓝, 2=Medium绿, 3=Heavy深蓝, 4=Red
            row = 4 + type;  // 行4开始是敌人
        }

        // 每类型占4列(4个方向), 取当前方向
        const col = type * 4 + (dir % 4);

        ctx.drawImage(
            this.sprites.tanks,
            col * TILE_LARGE, row * TILE_LARGE, TILE_LARGE, TILE_LARGE,  // 源区域(32x32)
            x, y, T, T  // 目标区域(16x16, 缩放)
        );
        return true;
    }

    /**
     * 绘制玩家坦克 (来自 Miscellaneous.png)
     * 行0: 4方向坦克 (col0=左, col1=上, col2=右, col3=下)
     */
    drawPlayerTank(x, y, dir, frame = 0) {
        if (!this.loaded || !this.sprites.misc) return false;
        const ctx = this.ctx;
        const T = 16;
        const row = 0;
        const dirMap = [1, 2, 3, 0]; // [上,右,下,左] → [col1,col2,col3,col0]
        const col = dirMap[dir];

        ctx.drawImage(this.sprites.misc, col * T, row * T, T, T, x, y, T, T);
        return true;
    }

    /**
     * 绘制敌人坦克 (来自 Miscellaneous.png)
     * 行1=Light灰, 行2=Speed蓝, 行3=Medium绿, 行4=Heavy深蓝
     * 每行4方向: col0=上, col1=右, col2=下, col3=左
     */
    drawEnemyTank(x, y, type, dir, frame = 0) {
        if (!this.loaded || !this.sprites.misc) return false;
        const ctx = this.ctx;
        const T = 16;
        const row = 1 + type;
        const dirMap = [0, 1, 2, 3]; // [上,右,下,左] → [col0,col1,col2,col3]
        const col = dirMap[dir];

        ctx.drawImage(this.sprites.misc, col * T, row * T, T, T, x, y, T, T);
        return true;
    }

    /**
     * 绘制道具 (Miscellaneous.png 行6-7)
     * 0=⭐星星, 1=💣炸弹, 2=⏰时钟, 3=🛡️头盔, 4=⛏️铁锹, 5=🚀坦克
     */
    drawPowerup(x, y, type, frame = 0) {
        if (!this.loaded || !this.sprites.misc) return false;
        const ctx = this.ctx;
        const T = 16;

        // 行6: star,bomb,clock; 行7: helmet,shovel,tank
        const powerupLayout = [
            [6, 0], // star
            [6, 1], // bomb
            [6, 2], // clock
            [7, 0], // helmet
            [7, 1], // shovel
            [7, 2], // tank
        ];

        const layout = powerupLayout[type];
        if (!layout) return false;

        ctx.drawImage(
            this.sprites.misc,
            layout[1] * T, layout[0] * T, T, T,
            x, y, T, T
        );
        return true;
    }

    /**
     * 绘制子弹 (Bullet.png - 8x8)
     */
    drawBullet(x, y, isPlayer = true) {
        if (!this.loaded || !this.sprites.bullet) return false;
        const ctx = this.ctx;
        ctx.drawImage(
            this.sprites.bullet,
            0, 0, 8, 8,
            x - 2, y - 2, 4, 4
        );
        return true;
    }

    /**
     * 绘制爆炸 (Miscellaneous.png 行8-12)
     */
    drawExplosion(x, y, frame = 0) {
        if (!this.loaded || !this.sprites.misc) return false;
        const ctx = this.ctx;
        const T = 16;

        // 爆炸分4阶段: 行8,9,10,11
        const stage = Math.min(3, Math.floor(frame / 4));
        const row = 8 + stage;
        const col = 0;

        ctx.drawImage(
            this.sprites.misc,
            col * T, row * T, T, T,
            x - 8, y - 8, 16, 16
        );
        return true;
    }

    /**
     * 绘制基地/老鹰 (Miscellaneous.png 行14, col5-6)
     */
    drawBase(x, y, isSteel = false) {
        if (!this.loaded || !this.sprites.misc) return false;
        const ctx = this.ctx;
        const T = 16;

        const col = isSteel ? 6 : 5;
        ctx.drawImage(
            this.sprites.misc,
            col * T, 14 * T, T, T,
            x, y, T, T
        );
        return true;
    }
}
