/**
 * SpriteManager - Battle City (1985) 纯色绘制版本
 * 根据 game-ui-elements.html 设计，使用 fillRect 绘制所有元素
 */

export class SpriteManager {
    constructor(ctx) {
        this.ctx = ctx;
        this.T = 8;  // 每格8像素

        // 颜色定义 - 从 game-ui-elements.html
        this.COLORS = {
            // 玩家坦克 - 沙漠色
            PLAYER_BODY: '#c19a6b',
            PLAYER_DARK: '#8b7355',
            PLAYER_LIGHT: '#d4b896',

            // 敌方坦克 - 灰色复古
            ENEMY_LIGHT: '#888888',
            ENEMY_SPEED: '#00BFFF',
            ENEMY_MEDIUM: '#32CD32',
            ENEMY_HEAVY: '#4169E1',
            ENEMY_BOSS: '#FF4444',

            // 子弹
            BULLET_PLAYER: '#ffff00',
            BULLET_ENEMY: '#ffcc00',

            // 地形
            BRICK: '#5c3a21',
            BRICK_MORTAR: '#2a1a0f',
            STEEL: '#505050',
            STEEL_LIGHT: '#707070',
            STEEL_DARK: '#303030',
            WATER: '#1e90ff',
            WATER_DARK: '#00bfff',
            FOREST: '#228b22',
            FOREST_DARK: '#006400',
            ICE: '#b0e0e6',

            // 基地
            BASE_GOLD: '#ffcc00',
            BASE_GOLD_DARK: '#cc9900',
            BASE_STEEL: '#606060',

            // 爆炸
            EXPLOSION_CORE: '#ffffcc',
            EXPLOSION_MID: '#ffcc00',
            EXPLOSION_OUTER: '#ff6600',

            // 道具
            POWERUP_STAR: '#ffcc00',
            POWERUP_BOMB: '#333333',
            POWERUP_CLOCK: '#00d4ff',
            POWERUP_HELMET: '#ffcc00',
            POWERUP_SHOVEL: '#8b4513',
            POWERUP_TANK: '#32CD32',

            // HUD
            HUD_TEXT: '#ffffff',
        };
    }

    async load() {
        this.loaded = false;
        console.log('SpriteManager: using pure color rendering (game-ui-elements style)');
    }

    /**
     * 颜色加深
     */
    _shadeColor(color, percent) {
        const num = parseInt(color.replace('#', ''), 16);
        const amt = Math.round(2.55 * percent);
        const R = Math.max(0, Math.min(255, (num >> 16) + amt));
        const G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + amt));
        const B = Math.max(0, Math.min(255, (num & 0x0000FF) + amt));
        return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }

    /**
     * 绘制矩形
     */
    drawRect(x, y, w, h, color) {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(x, y, w, h);
    }

    // ========== 坦克绘制 ==========

    /**
     * 绘制玩家坦克 (16x16)
     */
    drawPlayerTank(x, y, dir, frame = 0) {
        const ctx = this.ctx;
        const color = this.COLORS.PLAYER_BODY;
        const darker = this.COLORS.PLAYER_DARK;
        const lighter = this.COLORS.PLAYER_LIGHT;

        ctx.save();
        ctx.translate(x + 8, y + 8);
        ctx.rotate(dir * Math.PI / 2);

        // 履带 - 填满左右两侧
        ctx.fillStyle = darker;
        ctx.fillRect(-8, -8, 3, 16);  // 左履带
        ctx.fillRect(5, -8, 3, 16);   // 右履带

        // 履带细节
        ctx.fillStyle = color;
        const trackOffset = (frame % 4) * 1;
        for (let i = -2; i <= 1; i++) {
            ctx.fillRect(-7, i * 4 + trackOffset, 2, 2);
            ctx.fillRect(6, i * 4 + trackOffset, 2, 2);
        }

        // 车身主体 - 10x10中心
        ctx.fillStyle = color;
        ctx.fillRect(-5, -5, 10, 10);
        ctx.fillStyle = darker;
        ctx.fillRect(-5, -5, 10, 2);
        ctx.fillRect(-5, 3, 10, 2);
        ctx.fillStyle = lighter;
        ctx.fillRect(-4, -4, 8, 2);

        // 炮塔
        ctx.fillStyle = darker;
        ctx.fillRect(-4, -4, 8, 8);
        ctx.fillStyle = color;
        ctx.fillRect(-2, -8, 4, 6);  // 炮管
        ctx.fillStyle = lighter;
        ctx.fillRect(-2, -8, 4, 1);

        ctx.restore();
        return true;
    }

    /**
     * 绘制敌方坦克 (16x16)
     */
    drawEnemyTank(x, y, type, dir, frame = 0, isFlashing = false) {
        const ctx = this.ctx;

        // 根据类型选择颜色
        const colors = [
            [this.COLORS.ENEMY_LIGHT, '#666666', '#aaaaaa'],    // 轻型
            [this.COLORS.ENEMY_SPEED, '#0099cc', '#66ddff'],    // 速度型
            [this.COLORS.ENEMY_MEDIUM, '#228822', '#66ff66'],   // 中型
            [this.COLORS.ENEMY_HEAVY, '#2a4a8a', '#6699ff'],    // 重型
            [this.COLORS.ENEMY_BOSS, '#aa2222', '#ff6666'],     // BOSS
        ];
        const [bodyColor, darkColor, lightColor] = colors[type] || colors[0];

        // 闪烁效果：只有 isRedFlash=true 的坦克才闪红，且频率降低
        const flashState = isFlashing && Math.floor(frame / 16) % 2 === 0;
        const displayColor = flashState ? this.COLORS.ENEMY_BOSS : bodyColor;
        const displayDark = flashState ? '#aa2222' : darkColor;
        const displayLight = flashState ? '#ff6666' : lightColor;

        ctx.save();
        ctx.translate(x + 8, y + 8);
        ctx.rotate(dir * Math.PI / 2);

        // 履带 - 填满左右两侧
        ctx.fillStyle = displayDark;
        ctx.fillRect(-8, -8, 3, 16);  // 左履带
        ctx.fillRect(5, -8, 3, 16);   // 右履带

        // 履带细节
        ctx.fillStyle = displayColor;
        const trackOffset = (frame % 4) * 1;
        for (let i = -2; i <= 1; i++) {
            ctx.fillRect(-7, i * 4 + trackOffset, 2, 2);
            ctx.fillRect(6, i * 4 + trackOffset, 2, 2);
        }

        // 车身主体 - 10x10中心
        ctx.fillStyle = displayColor;
        ctx.fillRect(-5, -5, 10, 10);
        ctx.fillStyle = displayDark;
        ctx.fillRect(-5, -5, 10, 2);
        ctx.fillRect(-5, 3, 10, 2);
        ctx.fillStyle = displayLight;
        ctx.fillRect(-4, -4, 8, 2);

        // 炮塔
        ctx.fillStyle = displayDark;
        ctx.fillRect(-4, -4, 8, 8);
        ctx.fillStyle = displayColor;
        ctx.fillRect(-2, -8, 4, 6);  // 炮管
        ctx.fillStyle = displayLight;
        ctx.fillRect(-2, -8, 4, 1);  // 炮管高光

        ctx.restore();
        return true;
    }

    // ========== 地形绘制 ==========

    /**
     * 绘制地形 (16x16)
     */
    drawTile(x, y, tileType) {
        const ctx = this.ctx;

        switch (tileType) {
            case 1: // 砖墙
                this._drawBrickTile(x, y);
                break;
            case 2: // 钢铁
                this._drawSteelTile(x, y);
                break;
            case 3: // 水
                this._drawWaterTile(x, y);
                break;
            case 4: // 森林
                this._drawForestTile(x, y);
                break;
            case 5: // 冰
                this._drawIceTile(x, y);
                break;
            default: // 空地
                break;
        }
        return true;
    }

    /**
     * 绘制砖墙
     */
    _drawBrickTile(x, y) {
        const ctx = this.ctx;
        const T = 16;
        const brickW = 7;
        const brickH = 3;
        const mortar = 1;

        // 底层
        ctx.fillStyle = '#3d2817';
        ctx.fillRect(x, y, T, T);

        // 砖块
        for (let row = 0; row < 4; row++) {
            const offset = (row % 2) * (brickW / 2);
            for (let col = -1; col < 3; col++) {
                const bx = x + col * (brickW + mortar) + offset;
                const by = y + row * (brickH + mortar) + 1;

                if (bx < x || bx + brickW > x + T) continue;

                // 砖块渐变
                const gradient = ctx.createLinearGradient(bx, by, bx, by + brickH);
                gradient.addColorStop(0, '#6d4a31');
                gradient.addColorStop(0.5, '#5c3a21');
                gradient.addColorStop(1, '#4a2a15');
                ctx.fillStyle = gradient;
                ctx.fillRect(bx, by, Math.min(brickW, x + T - bx), brickH);

                // 高光
                ctx.fillStyle = 'rgba(255,255,255,0.1)';
                ctx.fillRect(bx, by, Math.min(brickW, x + T - bx), 1);
            }
        }

        // 砖缝
        ctx.fillStyle = this.COLORS.BRICK_MORTAR;
        ctx.fillRect(x, y + 4, T, 1);
        ctx.fillRect(x, y + 8, T, 1);
        ctx.fillRect(x, y + 12, T, 1);
    }

    /**
     * 绘制钢铁墙
     */
    _drawSteelTile(x, y) {
        const ctx = this.ctx;
        const T = 16;

        // 底层
        ctx.fillStyle = '#1a1a1a';
        ctx.fillRect(x, y, T, T);

        // 钢铁板块
        const plateW = 6;
        const plateH = 6;

        // 左上板块
        this._drawSteelPlate(ctx, x + 1, y + 1, plateW, plateH);
        // 右上板块
        this._drawSteelPlate(ctx, x + 9, y + 1, plateW, plateH);
        // 左下板块
        this._drawSteelPlate(ctx, x + 1, y + 9, plateW, plateH);
        // 右下板块
        this._drawSteelPlate(ctx, x + 9, y + 9, plateW, plateH);

        // 接缝
        ctx.fillStyle = '#222';
        ctx.fillRect(x + 7, y, 2, T);
        ctx.fillRect(x, y + 7, T, 2);
    }

    /**
     * 绘制钢铁板块
     */
    _drawSteelPlate(ctx, x, y, w, h) {
        // 板块渐变
        const gradient = ctx.createLinearGradient(x, y, x + w, y + h);
        gradient.addColorStop(0, '#606060');
        gradient.addColorStop(0.3, '#707070');
        gradient.addColorStop(0.5, '#606060');
        gradient.addColorStop(0.7, '#505050');
        gradient.addColorStop(1, '#404040');
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, w, h);

        // 高光边缘
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.fillRect(x, y, w, 1);
        ctx.fillRect(x, y, 1, h);

        // 阴影边缘
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(x, y + h - 1, w, 1);
        ctx.fillRect(x + w - 1, y, 1, h);

        // 铆钉
        ctx.fillStyle = '#888';
        ctx.beginPath();
        ctx.arc(x + 2, y + 2, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + w - 2, y + 2, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 2, y + h - 2, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + w - 2, y + h - 2, 1, 0, Math.PI * 2);
        ctx.fill();
    }

    /**
     * 绘制水
     */
    _drawWaterTile(x, y) {
        const ctx = this.ctx;
        const T = 16;

        ctx.fillStyle = '#1a5f8a';
        ctx.fillRect(x, y, T, T);

        // 波浪
        ctx.fillStyle = 'rgba(30, 144, 255, 0.5)';
        ctx.beginPath();
        ctx.moveTo(x, y + 6);
        for (let i = 0; i <= T; i += 4) {
            const wx = x + i;
            const wy = y + 6 + Math.sin((i + 8) * 0.4) * 2;
            ctx.lineTo(wx, wy);
        }
        ctx.lineTo(x + T, y + T);
        ctx.lineTo(x, y + T);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(0, 191, 255, 0.4)';
        ctx.beginPath();
        ctx.moveTo(x, y + 11);
        for (let i = 0; i <= T; i += 4) {
            const wx = x + i;
            const wy = y + 11 + Math.sin((i + 4) * 0.5) * 2;
            ctx.lineTo(wx, wy);
        }
        ctx.lineTo(x + T, y + T);
        ctx.lineTo(x, y + T);
        ctx.closePath();
        ctx.fill();
    }

    /**
     * 绘制森林
     */
    _drawForestTile(x, y) {
        const ctx = this.ctx;
        const T = 16;

        ctx.fillStyle = '#0d3d0d';
        ctx.fillRect(x, y, T, T);

        // 草地
        ctx.fillStyle = this.COLORS.FOREST;
        for (let i = 0; i < 8; i++) {
            const gx = x + (i % 4) * 4 + 2;
            const gy = y + Math.floor(i / 4) * 8 + 4;

            ctx.beginPath();
            ctx.moveTo(gx, gy + 4);
            ctx.quadraticCurveTo(gx + 1, gy + 2, gx + 2, gy);
            ctx.quadraticCurveTo(gx + 3, gy + 2, gx + 4, gy + 4);
            ctx.fill();
        }

        // 深色斑点
        ctx.fillStyle = 'rgba(0, 50, 0, 0.3)';
        ctx.beginPath();
        ctx.arc(x + 4, y + 4, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 12, y + 10, 2, 0, Math.PI * 2);
        ctx.fill();
    }

    /**
     * 绘制冰
     */
    _drawIceTile(x, y) {
        const ctx = this.ctx;
        const T = 16;

        // 底层冰蓝渐变
        const gradient = ctx.createLinearGradient(x, y, x + T, y + T);
        gradient.addColorStop(0, '#c0e8f8');
        gradient.addColorStop(0.5, '#a0d0e0');
        gradient.addColorStop(1, '#80c0d0');
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, T, T);

        // 裂纹
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(x + 8, y + 8);
        ctx.lineTo(x + 4, y + 2);
        ctx.moveTo(x + 8, y + 8);
        ctx.lineTo(x + 14, y + 6);
        ctx.moveTo(x + 8, y + 8);
        ctx.lineTo(x + 12, y + 14);
        ctx.moveTo(x + 8, y + 8);
        ctx.lineTo(x + 2, y + 12);
        ctx.stroke();

        // 高光
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.beginPath();
        ctx.ellipse(x + 4, y + 4, 3, 2, -0.5, 0, Math.PI * 2);
        ctx.fill();
    }

    /**
     * 绘制砖墙8x8子块
     */
    drawBrickSubBlock(x, y, subIdx) {
        const ctx = this.ctx;

        // 确定子块在16x16中的位置
        const bx = x + (subIdx % 2) * 8;
        const by = y + Math.floor(subIdx / 2) * 8;

        ctx.fillStyle = '#5c3a21';
        ctx.fillRect(bx, by, 8, 8);

        // 砖纹
        ctx.fillStyle = '#4a2a15';
        ctx.fillRect(bx + 1, by + 1, 3, 2);
        ctx.fillRect(bx + 5, by + 4, 2, 2);

        // 高光
        ctx.fillStyle = 'rgba(255,255,255,0.1)';
        ctx.fillRect(bx, by, 8, 1);
        ctx.fillRect(bx, by, 1, 8);
        return true;
    }

    // ========== 子弹绘制 ==========

    /**
     * 绘制子弹
     */
    drawBullet(x, y, isPlayer = true) {
        const ctx = this.ctx;
        const color = isPlayer ? this.COLORS.BULLET_PLAYER : this.COLORS.BULLET_ENEMY;

        // 发光
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.3;
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();

        // 子弹核心
        ctx.globalAlpha = 1;
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 4;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, Math.PI * 2);
        ctx.fill();

        // 高光
        ctx.fillStyle = '#fff';
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(x - 0.5, y - 0.5, 0.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        return true;
    }

    // ========== 爆炸绘制 ==========

    /**
     * 绘制爆炸
     */
    drawExplosion(x, y, frame = 0, type = 'normal') {
        const ctx = this.ctx;
        const maxFrames = type === 'base' ? 40 : 30;
        const progress = Math.min(1, frame / maxFrames);

        const maxRadius = type === 'base' ? 20 : 12;
        const radius = progress * maxRadius;
        const alpha = 1 - progress;

        // 核心渐变
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, `rgba(255, 255, 200, ${alpha})`);
        gradient.addColorStop(0.3, `rgba(255, 200, 50, ${alpha * 0.8})`);
        gradient.addColorStop(1, `rgba(200, 50, 0, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();

        // 方块碎片
        if (progress < 0.6) {
            const debrisCount = type === 'base' ? 8 : 5;
            for (let i = 0; i < debrisCount; i++) {
                const angle = (i / debrisCount) * Math.PI * 2 + progress * 3;
                const dist = radius * 0.8;
                const dx = x + Math.cos(angle) * dist;
                const dy = y + Math.sin(angle) * dist;
                const size = 2 + (1 - progress) * 2;

                ctx.fillStyle = `rgba(255, ${150 - progress * 100}, 50, ${alpha})`;
                ctx.fillRect(dx - size/2, dy - size/2, size, size);
            }
        }

        return true;
    }

    // ========== 道具绘制 ==========

    /**
     * 绘制道具 (16x16)
     */
    drawPowerup(x, y, type) {
        const ctx = this.ctx;
        const cx = x + 8, cy = y + 8;

        switch(type) {
            case 0: // 星星 - 火力
                this._drawStar(ctx, cx, cy, 6, this.COLORS.POWERUP_STAR);
                break;
            case 1: // 炸弹
                this._drawBomb(ctx, cx, cy);
                break;
            case 2: // 时钟
                this._drawClock(ctx, cx, cy);
                break;
            case 3: // 头盔
                this._drawHelmet(ctx, cx, cy);
                break;
            case 4: // 铲子
                this._drawShovel(ctx, cx, cy);
                break;
            case 5: // 坦克
                this._drawPowerupTank(ctx, cx, cy);
                break;
        }
        return true;
    }

    _drawStar(ctx, cx, cy, r, color) {
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 6;
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            const angle = (i * 72 - 90) * Math.PI / 180;
            const outerR = r;
            const innerR = r * 0.4;
            const ox = cx + Math.cos(angle) * outerR;
            const oy = cy + Math.sin(angle) * outerR;
            const ix = cx + Math.cos(angle + 36 * Math.PI / 180) * innerR;
            const iy = cy + Math.sin(angle + 36 * Math.PI / 180) * innerR;
            if (i === 0) ctx.moveTo(ox, oy);
            else ctx.lineTo(ox, oy);
            ctx.lineTo(ix, iy);
        }
        ctx.closePath();
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    _drawBomb(ctx, cx, cy) {
        ctx.fillStyle = '#333';
        ctx.shadowColor = '#ff6600';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(cx, cy + 1, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffcc00';
        ctx.fillRect(cx - 1, cy - 7, 2, 5);
        ctx.fillStyle = '#ff6600';
        ctx.beginPath();
        ctx.arc(cx, cy - 7, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    _drawClock(ctx, cx, cy) {
        ctx.fillStyle = '#fff';
        ctx.shadowColor = '#00d4ff';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx, cy - 3);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + 3, cy);
        ctx.stroke();
        ctx.shadowBlur = 0;
    }

    _drawHelmet(ctx, cx, cy) {
        ctx.fillStyle = '#ffcc00';
        ctx.shadowColor = '#ffcc00';
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(cx, cy + 1, 6, Math.PI, 0, false);
        ctx.fill();
        ctx.fillRect(cx - 6, cy + 1, 12, 3);
        ctx.shadowBlur = 0;
    }

    _drawShovel(ctx, cx, cy) {
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(cx - 1, cy - 5, 3, 10);
        ctx.fillStyle = '#666';
        ctx.fillRect(cx - 4, cy + 2, 8, 4);
    }

    _drawPowerupTank(ctx, cx, cy) {
        ctx.fillStyle = '#32CD32';
        ctx.shadowColor = '#32CD32';
        ctx.shadowBlur = 6;
        ctx.fillRect(cx - 4, cy - 2, 8, 6);
        ctx.fillRect(cx - 1, cy - 6, 2, 5);
        ctx.shadowBlur = 0;
    }

    // ========== 基地绘制 ==========

    /**
     * 绘制基地
     */
    drawBase(x, y, isSteel = false) {
        const ctx = this.ctx;
        const cx = x + 8, cy = y + 8;
        const T = 16;

        if (isSteel) {
            // 钢铁基地 - 银色金属质感
            ctx.fillStyle = '#2a2a2a';
            ctx.fillRect(x, y, T, T);

            // 菱形金属框架
            const gradient = ctx.createLinearGradient(x, y, x + T, y + T);
            gradient.addColorStop(0, '#a0a0a0');
            gradient.addColorStop(0.25, '#d0d0d0');
            gradient.addColorStop(0.5, '#c0c0c0');
            gradient.addColorStop(0.75, '#909090');
            gradient.addColorStop(1, '#606060');

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.moveTo(cx, y + 1);
            ctx.lineTo(x + T - 1, cy);
            ctx.lineTo(cx, y + T - 1);
            ctx.lineTo(x + 1, cy);
            ctx.closePath();
            ctx.fill();

            // 金属边缘高光
            ctx.strokeStyle = '#e0e0e0';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(cx, y + 1);
            ctx.lineTo(x + T - 1, cy);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(x + 1, cy);
            ctx.lineTo(cx, y + 1);
            ctx.stroke();

            // 中心钢铁铆钉
            ctx.fillStyle = '#505050';
            ctx.beginPath();
            ctx.arc(cx, cy, 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#808080';
            ctx.beginPath();
            ctx.arc(cx - 0.5, cy - 0.5, 0.8, 0, Math.PI * 2);
            ctx.fill();
        } else {
            // 霸气雄鹰基地 - 精细像素风格
            ctx.fillStyle = '#1a1208';
            ctx.fillRect(x, y, T, T);

            // 外发光效果
            ctx.shadowColor = '#ff8800';
            ctx.shadowBlur = 8 + Math.sin(Date.now() * 0.005) * 2;

            // 菱形金色底座
            const baseGrad = ctx.createLinearGradient(x, y, x + T, y + T);
            baseGrad.addColorStop(0, '#fff4b0');
            baseGrad.addColorStop(0.2, '#ffd700');
            baseGrad.addColorStop(0.4, '#ffb800');
            baseGrad.addColorStop(0.6, '#ff9500');
            baseGrad.addColorStop(0.8, '#ffb800');
            baseGrad.addColorStop(1, '#ff6600');

            ctx.fillStyle = baseGrad;
            ctx.beginPath();
            ctx.moveTo(cx, y + 0.5);
            ctx.lineTo(x + T - 0.5, cy);
            ctx.lineTo(cx, y + T - 0.5);
            ctx.lineTo(x + 0.5, cy);
            ctx.closePath();
            ctx.fill();

            ctx.shadowBlur = 0;

            // 雄鹰头部轮廓
            ctx.fillStyle = '#4a3000';
            // 头顶
            ctx.fillRect(cx - 3, y + 2, 6, 2);
            // 头部两侧
            ctx.fillRect(cx - 4, y + 3, 8, 2);
            // 颈部
            ctx.fillRect(cx - 2, y + 4, 4, 2);

            // 雄鹰羽冠（金色）
            ctx.fillStyle = '#ffd700';
            ctx.beginPath();
            ctx.moveTo(cx, y + 1);
            ctx.lineTo(cx - 1.5, y + 3);
            ctx.lineTo(cx + 1.5, y + 3);
            ctx.closePath();
            ctx.fill();

            // 鹰眼（凶狠有神）
            ctx.fillStyle = '#ff0000';
            ctx.beginPath();
            ctx.arc(cx - 2, cy - 2, 1.2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + 2, cy - 2, 1.2, 0, Math.PI * 2);
            ctx.fill();

            // 鹰眼瞳孔
            ctx.fillStyle = '#000000';
            ctx.beginPath();
            ctx.arc(cx - 2, cy - 2, 0.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + 2, cy - 2, 0.5, 0, Math.PI * 2);
            ctx.fill();

            // 鹰眼高光
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(cx - 2.3, cy - 2.3, 0.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(cx + 1.7, cy - 2.3, 0.3, 0, Math.PI * 2);
            ctx.fill();

            // 喙（锐利）
            ctx.fillStyle = '#ff8c00';
            ctx.beginPath();
            ctx.moveTo(cx - 1.5, cy);
            ctx.lineTo(cx, cy + 3);
            ctx.lineTo(cx + 1.5, cy);
            ctx.closePath();
            ctx.fill();

            // 下颌
            ctx.fillStyle = '#cc6600';
            ctx.fillRect(cx - 1, cy + 1, 2, 1);

            // 嘴内阴影
            ctx.fillStyle = '#8b4500';
            ctx.fillRect(cx - 0.5, cy + 1, 1, 1);

            // 雄鹰胸部（金色渐变）
            const chestGrad = ctx.createLinearGradient(cx, cy, cx, cy + 4);
            chestGrad.addColorStop(0, '#ffd700');
            chestGrad.addColorStop(1, '#b8860b');
            ctx.fillStyle = chestGrad;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx - 3, cy + 4);
            ctx.lineTo(cx + 3, cy + 4);
            ctx.closePath();
            ctx.fill();

            // 翅膀展开效果
            ctx.fillStyle = '#8b6914';
            // 左翼
            ctx.beginPath();
            ctx.moveTo(x + 2, cy);
            ctx.lineTo(x + 1, cy - 2);
            ctx.lineTo(x + 4, cy + 1);
            ctx.closePath();
            ctx.fill();
            // 右翼
            ctx.beginPath();
            ctx.moveTo(x + T - 2, cy);
            ctx.lineTo(x + T - 1, cy - 2);
            ctx.lineTo(x + T - 4, cy + 1);
            ctx.closePath();
            ctx.fill();

            // 鹰爪装饰
            ctx.fillStyle = '#ffd700';
            ctx.fillRect(cx - 2, cy + 4, 1, 2);
            ctx.fillRect(cx + 1, cy + 4, 1, 2);
            ctx.fillRect(cx - 1, cy + 4, 1, 2);

            // 底部装饰线
            ctx.strokeStyle = '#ff6600';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(cx - 4, cy + 6);
            ctx.lineTo(cx + 4, cy + 6);
            ctx.stroke();
        }
        return true;
    }

    // ========== HUD绘制 ==========

    /**
     * 绘制小坦克图标 (8x8)
     */
    drawMiniTank(x, y) {
        const ctx = this.ctx;
        ctx.fillStyle = this.COLORS.PLAYER_BODY;
        ctx.fillRect(x + 1, y + 1, 6, 6);
        ctx.fillStyle = this.COLORS.PLAYER_DARK;
        ctx.fillRect(x + 3, y + 1, 2, 4);
        return true;
    }

    /**
     * 绘制数字 (8x8)
     */
    drawNumber(num, x, y) {
        const ctx = this.ctx;
        ctx.fillStyle = this.COLORS.HUD_TEXT;
        ctx.font = '8px monospace';
        ctx.fillText(num.toString(), x, y + 8);
        return true;
    }

    /**
     * 绘制字母 (8x8)
     */
    drawChar(char, x, y) {
        const ctx = this.ctx;
        ctx.fillStyle = this.COLORS.HUD_TEXT;
        ctx.font = '8px monospace';
        ctx.fillText(char.toUpperCase(), x, y + 8);
        return true;
    }

    /**
     * 绘制旗帜
     */
    drawFlag(x, y) {
        const ctx = this.ctx;
        ctx.fillStyle = this.COLORS.POWERUP_STAR;
        ctx.fillRect(x + 7, y + 1, 1, 14);
        ctx.fillRect(x + 5, y + 1, 5, 3);
        return true;
    }

    /**
     * 绘制"I"标记
     */
    drawI(x, y) {
        const ctx = this.ctx;
        ctx.fillStyle = this.COLORS.HUD_TEXT;
        ctx.fillRect(x + 3, y + 1, 2, 6);
        return true;
    }

    /**
     * 绘制"-"分隔符
     */
    drawDash(x, y) {
        const ctx = this.ctx;
        ctx.fillStyle = this.COLORS.HUD_TEXT;
        ctx.fillRect(x + 1, y + 3, 6, 2);
        return true;
    }
}
