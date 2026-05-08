# 设计文档：冰面滑行 / HUD布局 / 敌人AI改进

---

## 1. 冰面滑行系统

### 问题分析

原版FC冰面效果：坦克在冰面上会保持当前方向滑行，不会立即响应方向键改变方向，直到撞墙或离开冰面。

### 设计方案

#### 1.1 新增属性

```javascript
// Game.js constructor
this.iceSliding = false;      // 是否在滑行
this.iceDirection = null;     // 滑行方向
```

#### 1.2 冰面检测

在 `updatePlayer()` 中，检测玩家坦克中心点所在的地形：

```javascript
const centerTX = Math.floor((p.x + 8) / TILE);
const centerTY = Math.floor((p.y + 8) / TILE);
const onIce = this.map[centerTY] && this.map[centerTY][centerTX] === T_ICE;
```

#### 1.3 滑行逻辑

```
情况A: 不在冰面且不在滑行
  → 正常处理方向键输入

情况B: 在滑行中（在冰面上）
  → 保持原方向继续移动
  → 如果撞墙，结束滑行
  → 不处理新输入（保持惯性）

情况C: 不在滑行但在新冰面上
  → 记录滑行方向，进入滑行状态
  → 继续处理当前帧移动
```

#### 1.4 代码实现

```javascript
updatePlayer() {
    if (!this.player || !this.player.alive) return;
    const p = this.player;
    const input = this.input.get();

    // 检测是否在冰面上
    const centerTX = Math.floor((p.x + 8) / TILE);
    const centerTY = Math.floor((p.y + 8) / TILE);
    const onIce = this.map[centerTY] && this.map[centerTY][centerTX] === T_ICE;

    // 情况B: 冰面滑行中
    if (this.iceSliding && onIce) {
        const speed = 2;
        const newX = p.x + DX[this.iceDirection] * speed;
        const newY = p.y + DY[this.iceDirection] * speed;

        if (!this.collidesMap(newX, newY, 14, 14)) {
            p.x = Math.max(TILE, Math.min(newX, (GRID_W - 2) * TILE));
            p.y = Math.max(TILE, Math.min(newY, (GRID_H - 2) * TILE));
        } else {
            // 撞墙，结束滑行
            this.iceSliding = false;
            this.iceDirection = null;
        }
        return; // 滑行时不处理新输入
    }

    // 情况A/C: 正常移动
    let dx = 0, dy = 0;
    let newDir = p.dir;

    if (input.up) { dy = -2; newDir = DIR_UP; }
    if (input.down) { dy = 2; newDir = DIR_DOWN; }
    if (input.left) { dx = -2; newDir = DIR_LEFT; }
    if (input.right) { dx = 2; newDir = DIR_RIGHT; }

    if (dx !== 0 || dy !== 0) {
        p.dir = newDir;
        const newX = p.x + dx;
        const newY = p.y + dy;

        if (!this.collidesMap(newX, newY, 14, 14)) {
            p.x = Math.max(TILE, Math.min(newX, (GRID_W - 2) * TILE));
            p.y = Math.max(TILE, Math.min(newY, (GRID_H - 2) * TILE));

            // 情况C: 进入冰面，设置滑行状态
            if (onIce) {
                this.iceSliding = true;
                this.iceDirection = p.dir;
            }
        }
    }

    // 离开冰面，结束滑行状态
    if (!onIce && this.iceSliding) {
        this.iceSliding = false;
        this.iceDirection = null;
    }

    // 射击冷却和射击逻辑保持不变...
}
```

---

## 2. 敌人AI改进

### 问题分析

当前敌人仅随机换方向（每60帧），缺乏目标感。原版FC敌人应该有一定的朝向玩家移动倾向。

### 设计方案

#### 2.1 AI决策频率

从60帧改为30帧决策一次，提升反应速度。

#### 2.2 朝向玩家逻辑

```
每30帧决策:
  - 50%概率: 直接计算并朝玩家方向移动
  - 50%概率: 随机方向（保持一定不确定性）
```

朝向玩家计算：
```
如果 |dx| > |dy|: 水平方向更远 → 朝左或右
如果 |dy| > |dx|: 垂直方向更远 → 朝上或下
```

#### 2.3 代码实现

```javascript
updateEnemies() {
    if (this.enemiesFrozen) return;

    for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];

        e.moveTimer++;

        // AI决策频率: 30帧
        if (e.moveTimer > 30) {
            e.moveTimer = 0;

            if (this.player && this.player.alive) {
                const dx = this.player.x - e.x;
                const dy = this.player.y - e.y;

                // 50%概率直接追踪玩家
                if (Math.random() < 0.5) {
                    if (Math.abs(dx) > Math.abs(dy)) {
                        e.dir = dx > 0 ? DIR_RIGHT : DIR_LEFT;
                    } else {
                        e.dir = dy > 0 ? DIR_DOWN : DIR_UP;
                    }
                } else {
                    // 50%概率随机方向
                    e.dir = Math.floor(Math.random() * 4);
                }
            } else {
                e.dir = Math.floor(Math.random() * 4);
            }
        }

        // 移动保持不变...
        const speed = ENEMY_DATA[e.type].speed;
        const newX = e.x + DX[e.dir] * speed;
        const newY = e.y + DY[e.dir] * speed;

        if (!this.collidesMap(newX, newY, 14, 14)) {
            e.x = newX;
            e.y = newY;
        } else {
            // 撞墙随机换方向
            e.dir = Math.floor(Math.random() * 4);
        }

        // 边界限制...
        e.x = Math.max(TILE, Math.min(e.x, (GRID_W - 2) * TILE));
        e.y = Math.max(TILE, Math.min(e.y, (GRID_H - 2) * TILE));

        // 射击逻辑保持不变...
    }
}
```

---

## 3. HUD精确布局

### 问题分析

原版FC HUD布局：
- 第一行 Y=8-15: "SCORE" + 数值 | "HI" + 数值 | "ROUND" + 数值
- 第二行 Y=24-31: "TANKS" + 坦克图标(生命数)
- 地图从 Y=24 开始

当前实现：
- HUD从Y=16开始，地图从Y=16开始
- 需要调整为原版布局

### 设计方案

#### 3.1 renderHUD() 修改

```javascript
renderHUD() {
    const ctx = this.ctx;

    // 第一行 Y=8-15: SCORE | HI | ROUND
    ctx.fillStyle = '#FFF';
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('SCORE', 8, 15);
    ctx.fillText(`${this.score}`, 8, 23);

    ctx.textAlign = 'center';
    ctx.fillText('HI', 128, 15);
    ctx.fillText(`${this.hiScore}`, 128, 23);

    ctx.textAlign = 'right';
    ctx.fillText('ROUND', 248, 15);
    ctx.fillText(`${this.round}`, 248, 23);

    // 第二行 Y=24-31: TANKS (剩余生命)
    ctx.textAlign = 'left';
    ctx.fillText('TANKS', 8, 31);

    // 绘制坦克图标 (8x8像素)
    for (let i = 0; i < this.lives; i++) {
        const iconX = 48 + i * 12;
        ctx.fillStyle = '#4CAF50';
        ctx.fillRect(iconX, 23, 8, 8);
        ctx.fillRect(iconX - 2, 23, 2, 4);  // 履带
        ctx.fillRect(iconX + 8, 23, 2, 4); // 履带
    }
}
```

#### 3.2 renderGame() 地图偏移修改

```javascript
renderGame() {
    this.ctx.save();

    // 原版FC: 地图从Y=24开始 (HUD占Y=8-23)
    const MAP_OFFSET_Y = 24;
    this.ctx.beginPath();
    this.ctx.rect(0, MAP_OFFSET_Y, WIDTH, HEIGHT - MAP_OFFSET_Y);
    this.ctx.clip();

    for (let y = 0; y < GRID_H; y++) {
        for (let x = 0; x < GRID_W; x++) {
            const tile = this.map[y][x];
            const px = x * TILE;
            const py = y * TILE + MAP_OFFSET_Y;  // 添加偏移

            switch (tile) {
                case T_BRICK: this.renderBrick(px, py); break;
                case T_STEEL: this.renderSteel(px, py); break;
                // ... 其他地形
            }
        }
    }

    // 玩家、敌人、子弹、爆炸渲染...

    this.ctx.restore();
    this.renderHUD();
}
```

---

## 4. 关卡元素对照验证

### 验证清单

| 元素 | 原版FC | 当前实现 | 需确认 |
|------|--------|----------|--------|
| 基地位置 | (6,12) | (6,12) | ✅ |
| 基地外观 | 老鹰sprite | fallback棕色方块 | ⚠️ 已修复sprite |
| 砖墙可破坏 | 1发 | 1发 | ✅ |
| 钢铁墙不可破坏 | 是 | 是 | ✅ |
| 水域子弹穿透 | 是 | 是 | ✅ |
| 森林子弹穿透 | 是 | 是 | ✅ |
| 冰面子弹穿透 | 是 | 是 | ✅ |
| 冰面坦克滑行 | 是 | ❌ 待实现 | ⏳ |
| 敌人出生点 | 4角 | 4角 | ✅ |
| 每波敌人数 | 4-5 | 4 | ✅ |
| 总敌人数 | 20/30/40 | 20 | ⏳ 需按关卡调整 |

### 关卡差异对比

**第1关原版布局特点**：
- 顶部有横向砖墙掩护
- 两侧有竖向砖墙
- 基地3x3砖墙保护
- 中央有通道供玩家移动

**第2关原版布局特点**：
- 对称布局
- 中央有菱形砖墙
- 基地在中央

**第3关原版布局特点**：
- 迷宫式布局
- 更多砖墙提供掩护
- 战术性更强

### 待验证项

1. 各关卡砖墙数量是否与原版一致
2. 水域位置和范围
3. 森林覆盖是否覆盖敌人出生点
4. 冰面是否存在（部分关卡）

---

## 测试验证点

1. **冰面滑行测试**：
   - 将玩家移至冰面，观察是否保持滑行
   - 撞墙后是否停止滑行
   - 离开冰面后是否恢复正常控制

2. **敌人AI测试**：
   - 观察敌人是否有一定倾向朝向玩家
   - 确认不是100%追踪（保持随机性）

3. **HUD布局测试**：
   - 确认HUD在Y=8-23区域
   - 地图从Y=24开始
   - 文字和坦克图标位置正确

4. **关卡对照测试**：
   - 各关卡布局与原版截图对比
