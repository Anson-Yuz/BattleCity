# Technical Design - Pixel-Perfect Bug Fixes

## Context

游戏当前存在6个核心Bug，导致与原版Battle City体验不符。部分修复已在 `fix-core-bugs` 中实现，但需要验证和调整。

**当前代码状态**:
- `isSpawnPointSafe()` 和 `findSafeSpawnPoint()` 已添加
- `checkTankCollisions()` AABB碰撞已添加
- `spawnImmune` 2帧预热期已添加
- 基地3×3布局已配置
- **Sprite加载被禁用** (`SpriteManager.loaded = false`)

## Goals / Non-Goals

**Goals:**
- 实现像素级原版Battle City (1985)复刻
- 修复所有6个核心Bug
- 启用sprite渲染提升视觉质量

**Non-Goals:**
- 不修改游戏核心玩法数值（速度、HP等）
- 不添加新功能

## Decisions

### Decision 1: Sprite渲染启用

**方案**: 启用 `SpriteManager.loaded = true` 并验证sprite坐标

当前问题：
- `Miscellaneous.png` 是 256×439（不是 128×64）
- 坐标布局需要重新验证

**Alternatives considered**:
- 继续使用fallback渲染 → 视觉不够原版

### Decision 2: 基地布局

**方案**: 基地3×3布局，鹰标在中央(6,11)

地图布局：
```
[1] [1] [1]
[1] [6] [1]  ← 鹰标在中央
[1] [1] [1]
```

子弹击中鹰标(tile=6)时：
1. 设置 `baseAlive = false`
2. 触发 `addExplosion(x, y, 'base')`
3. 触发 `sound.playBaseExplosion()`
4. `checkLose()` 检测 `!baseAlive` → GAME_OVER

### Decision 3: 敌人生成检测

**方案**: `isSpawnPointSafe(sp)` 检测出生点及周围8格

检测内容：
- T_STEEL / T_WATER → 不安全
- T_BRICK（剩余子块≥2）→ 不安全
- 其他坦克位置 → 不安全

**问题**: 当前代码只清理出生点本身的砖墙，不清理周围。需要扩展清理逻辑。

### Decision 4: 坦克碰撞

**方案**: AABB分离轴碰撞检测

当前实现：
- 14×14碰撞箱
- 计算重叠区域
- 按较小重叠方向分离

**问题**: 需要验证玩家子弹是否正确处理敌人碰撞。

## Risks / Trade-offs

- **Sprite坐标未验证** → 启用后可能显示错误图，需测试调整
- **敌人生成清理逻辑** → 可能清理过多周围砖墙，需要限制范围

## Open Questions

1. Sprite坐标是否正确？需要实际测试验证
2. 基地3×3布局是否与原版一致？
3. 敌人生成时是否应该清理周围砖墙？
