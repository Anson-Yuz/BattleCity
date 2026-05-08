# Bug修复变更：实现与原版Battle City (1985)一比一复刻

## Why

当前游戏存在6个核心Bug，导致游戏体验与原版Battle City严重不符。这些问题涉及：
1. **渲染系统**：界面简陋，sprite加载被禁用
2. **砖墙破坏**：动画细节与原版不符
3. **敌人生成**：可能出生在障碍物内
4. **击中效果**：边界无爆炸视觉
5. **坦克碰撞**：允许重叠穿透
6. **基地系统**：逻辑不完整，无法正确触发GAME_OVER

这些问题必须修复才能实现真正的原版体验。

## What Changes

1. **启用Sprite渲染** — 移除 `SpriteManager.loaded = false` 的禁用标记，使用真实sprite图渲染
2. **砖墙破坏动画** — 验证逐8×8子块闪烁消失逻辑，1帧白色闪烁后消失
3. **敌人生成安全检测** — `isSpawnPointSafe()` 检测周围8格，`findSafeSpawnPoint()` 选择安全点
4. **子弹边界爆炸** — 子弹超出游戏边界时触发 `addExplosion()`
5. **坦克AABB碰撞** — `checkTankCollisions()` 防止重叠穿透
6. **基地24×24布局** — 3×3布局（鹰标中央+砖墙底座），子弹击中鹰标触发GAME_OVER

## Capabilities

### New Capabilities
- `visual-fx`: 定义砖墙闪烁、爆炸特效的精确帧数和颜色
- `base-system`: 定义基地24×24鹰标结构和伤害判定
- `spawn-collision`: 定义敌人生成碰撞检测和预热期
- `tank-collision`: 定义坦克AABB碰撞检测和分离逻辑

### Modified Capabilities
- `game-core/brick-wall`: 砖墙逐子块破坏行为已定义，需验证实现正确性
- `game-core/renderer`: 添加sprite渲染支持

## Impact

- **受影响代码**: `src/game/Game.js`, `src/renderer/SpriteManager.js`, `src/renderer/Renderer.js`
- **受影响规格**: `game-core/spec.md` (砖墙、基地相关)
- **需要验证**: sprite裁剪坐标是否正确
