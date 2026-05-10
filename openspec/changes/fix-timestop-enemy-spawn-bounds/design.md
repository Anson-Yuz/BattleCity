## Problem

时间道具（秒表/时停）激活期间，敌方坦克刷新出生时坐标超出屏幕可视范围，导致坦克刷在屏幕外、不可见且无法交互。

## Solution

给敌方坦克出生逻辑加屏幕边界硬限制：出生坐标必须在屏幕内，超出则自动修正到最近合法边界点。

## Decisions

**修改1：spawnWave 出生点边界校验（行1068-1073）**

```javascript
// 新增：出生点边界校验
const spawnX = Math.max(0, Math.min(sp.x * TILE, WIDTH - 16));
const spawnY = Math.max(0, Math.min(sp.y * TILE, HEIGHT - 16));
```

将原始 `sp.x * TILE` 替换为校验后的 `spawnX`，`sp.y * TILE` 替换为 `spawnY`。

## Risks / Trade-offs

无风险。修改仅添加边界校验，不改变出生点选择逻辑。