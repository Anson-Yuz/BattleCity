const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// 输出目录
const OUT_DIR = path.join(__dirname, "src/assets/sprites");
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

// 清空旧素材
const existing = fs.readdirSync(OUT_DIR);
for (const f of existing) {
    fs.unlinkSync(path.join(OUT_DIR, f));
}

// 原版精灵表 1024×384，素材全部按 16×16 排列
const cropList = [
    // 玩家1（黄色坦克）基础方向
    { name: "player-up.png",         x: 0,   y: 0,  w: 16, h: 16 },
    { name: "player-down.png",       x: 16,  y: 0,  w: 16, h: 16 },
    { name: "player-left.png",       x: 32,  y: 0,  w: 16, h: 16 },
    { name: "player-right.png",      x: 48,  y: 0,  w: 16, h: 16 },

    // 玩家1 升级形态（2级-4级，只给你上方向，其他方向同理）
    { name: "player-l2-up.png",      x: 0,   y: 16, w: 16, h: 16 },
    { name: "player-l3-up.png",      x: 0,   y: 32, w: 16, h: 16 },
    { name: "player-l4-up.png",      x: 0,   y: 48, w: 16, h: 16 },

    // 敌方坦克 4种类型 上方向
    { name: "enemy-light-up.png",   x: 128, y: 0,  w: 16, h: 16 },
    { name: "enemy-medium-up.png",  x: 128, y: 16, w: 16, h: 16 },
    { name: "enemy-fast-up.png",    x: 128, y: 32, w: 16, h: 16 },
    { name: "enemy-heavy-up.png",   x: 128, y: 48, w: 16, h: 16 },

    // 玩家2（绿色坦克）基础方向
    { name: "player2-up.png",        x: 0,   y: 64, w: 16, h: 16 },
    { name: "player2-down.png",      x: 16,  y: 64, w: 16, h: 16 },
    { name: "player2-left.png",      x: 32,  y: 64, w: 16, h: 16 },
    { name: "player2-right.png",    x: 48,  y: 64, w: 16, h: 16 },

    // 地形素材
    { name: "brick.png",             x: 384, y: 128, w: 16, h: 16 },
    { name: "steel.png",             x: 400, y: 128, w: 16, h: 16 },
    { name: "water.png",             x: 416, y: 128, w: 16, h: 16 },
    { name: "forest.png",            x: 432, y: 128, w: 16, h: 16 },
    { name: "ice.png",               x: 448, y: 128, w: 16, h: 16 },
    { name: "base.png",              x: 464, y: 128, w: 16, h: 16 },
    { name: "base-destroyed.png",    x: 480, y: 128, w: 16, h: 16 },

    // 道具
    { name: "star.png",              x: 384, y: 96,  w: 16, h: 16 },
    { name: "clock.png",             x: 400, y: 96,  w: 16, h: 16 },
    { name: "shovel.png",            x: 416, y: 96,  w: 16, h: 16 },
    { name: "helmet.png",            x: 432, y: 96,  w: 16, h: 16 },
    { name: "bomb.png",              x: 448, y: 96,  w: 16, h: 16 },
    { name: "tank-icon.png",         x: 464, y: 96,  w: 16, h: 16 },

    // 爆炸动画 1-5帧
    { name: "explosion-1.png",       x: 608, y: 96,  w: 16, h: 16 },
    { name: "explosion-2.png",       x: 624, y: 96,  w: 16, h: 16 },
    { name: "explosion-3.png",       x: 640, y: 96,  w: 16, h: 16 },
    { name: "explosion-4.png",       x: 656, y: 96,  w: 16, h: 16 },
    { name: "explosion-5.png",       x: 672, y: 96,  w: 16, h: 16 },

    // 子弹
    { name: "bullet.png",            x: 576, y: 112, w: 8,  h: 8 }
];

async function runCrop() {
    const img = sharp("./battlecity-spritesheet.png");
    for (const item of cropList) {
        await img
            .clone()
            .extract({ left: item.x, top: item.y, width: item.w, height: item.h })
            .toFile(path.join(OUT_DIR, item.name));
        console.log(`✅ 已裁切：${item.name}`);
    }
    console.log("\n🎉 全部裁切完成！素材已保存到 src/assets/sprites/");
}

runCrop().catch(err => console.error("❌ 裁切失败：", err));