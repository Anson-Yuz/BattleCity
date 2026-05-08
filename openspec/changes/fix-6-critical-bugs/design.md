# Technical Design - Fix 6 Critical Bugs

## Context

根据 `original-comparison.md` 的详细对比分析，当前游戏存在6个关键Bug需要精确修复。

## Decisions

### Decision 1: HUD高度修正

**问题**: HUD当前24px，应为16px

**方案**:
```javascript
// Game.js: 当前
const HUD_HEIGHT = 24;  // 错误

// 应改为
const HUD_HEIGHT = 16;  // 正确：两行8px
```

地图从Y=16开始（不是Y=24）。

### Decision 2: 标题画面布局

**问题**: 各元素Y坐标偏移

**方案** (根据original-comparison.md):
```javascript
// 坦克图标: Y=80-96
// BATTLE:     Y=104
// CITY:        Y=120
// PRESS ENTER: Y=152 (闪烁)
// 版权:        Y=200
```

### Decision 3: PAUSED遮罩透明度

**问题**: 当前0.7，应为0.5

**方案**:
```javascript
// Game.js renderPause()
this.ctx.fillStyle = 'rgba(0,0,0,0.5)';  // 改为0.5
```

### Decision 4: 砖墙逐子块破坏

**问题**: 可能整块消失

**当前实现** (已正确):
- `hitBrickSubBlock(tx, ty, bx, by, count)` 处理子块命中
- `updateBrickFlash()` 处理1帧闪烁→消失

**验证**: 确认渲染逻辑 `renderBrickWithSubBlocks()` 正确处理闪烁状态。

### Decision 5: 敌人生成"削墙"

**问题**: 敌人可能卡在砖墙里

**方案**:
```javascript
// updateSpawns() 中
if (spawnTile === T_BRICK) {
    // 清除砖墙
    this.map[sp.y][sp.x] = T_EMPTY;
    this.brickState[sp.y][sp.x] = null;
}
```

已存在逻辑，但需要验证是否清理**周围**砖墙。

### Decision 6: 坦克AABB碰撞

**问题**: 坦克可能重叠

**当前实现** (已添加):
- `checkTankCollisions()` 使用AABB分离
- 14×14碰撞箱

**需要验证**: 是否每帧调用，是否正确处理玩家-敌人、敌人-敌人碰撞。

### Decision 7: 基地24×24结构

**问题**: 当前基地布局不符合原版

**方案**:
```
基地 3×3 布局:
[1] [1] [1]
[1] [6] [1]  ← 鹰标(6)在中央
[1] [1] [1]

砖墙底座 + 鹰标 = 24×24
```

**伤害逻辑**:
- 子弹击中鹰标(tile=6) → baseAlive=false → GAME_OVER

## Risks / Trade-offs

- **HUD高度改变** 可能影响其他UI元素布局 → 需要全面检查
- **基地24×24** 需要重新设计关卡地图 → 影响较大

## Open Questions

1. 敌人生成时是否需要清理**周围**砖墙？还是只清理出生点本身？
2. 基地周围的安全区应该是多大？
