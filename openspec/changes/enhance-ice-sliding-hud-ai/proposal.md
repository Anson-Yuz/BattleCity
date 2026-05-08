## Why

当前游戏存在4个影响原版FC复刻完整度的问题：
1. **冰面滑行未实现** - 原版FC冰面会使坦克保持方向滑行，直到撞墙或离开冰面
2. **敌人AI过于简单** - 仅随机换方向，无朝向玩家追踪逻辑
3. **HUD布局不精确** - 当前从Y=16开始，原版FC是Y=8-23两行布局
4. **关卡元素需对照验证** - 需要确保关卡地形与原版FC一致

这些问题影响游戏的原版复刻度和游戏体验。

## What Changes

1. **冰面滑行系统**：坦克在冰面上保持方向滑行直到撞墙
2. **敌人AI改进**：50%概率朝向玩家移动，提升挑战性
3. **HUD精确布局**：调整为Y=8-23两行布局，符合原版FC规格
4. **关卡元素验证文档**：对照原版验证各关卡地形元素

## Capabilities

### New Capabilities
- `ice-sliding`: 冰面滑行系统，坦克在冰面上保持方向滑行

### Modified Capabilities
- `game-core`: 修改玩家移动逻辑支持冰面滑行，修改敌人AI
- `renderer`: 修改HUD渲染布局

### Documentation
- `level-verification`: 新增关卡元素对照验证文档

## Impact

- 修改 `src/game/Game.js`：
  - 新增 `iceSliding`、`iceDirection` 属性
  - 修改 `updatePlayer()` 支持冰面滑行
  - 修改 `updateEnemies()` 支持朝向玩家AI
- 修改 `src/game/Game.js` `renderHUD()`：调整HUD布局至Y=8-23
- 新增 `openspec/specs/level-system/level-verification.md`：关卡元素对照文档
