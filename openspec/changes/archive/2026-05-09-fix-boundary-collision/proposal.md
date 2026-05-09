## Why

地图尺寸（208×208）与画布尺寸（256×240）不匹配，导致边界碰撞检测点偏移到可视区域之外。目前只有左边界有可见命中特效，上下右三边边界的碰撞检测发生在画布外，玩家完全看不到任何效果。

## What Changes

- 修改玩家子弹和敌人子弹的边界碰撞检测条件，将检测点从画布边缘(WIDTH/HEIGHT)改为地图实际边缘(GRID_W*TILE/GRID_H*TILE)
- 统一四边边界的命中特效触发位置，使其都在玩家可见范围内
- 修复第1331行错误使用 'boundary' 类型的问题（应为 'tank_hit'）

## Capabilities

### New Capabilities
- `boundary-collision`: 统一四边边界碰撞检测逻辑，确保命中特效在玩家可见范围内触发

### Modified Capabilities
- `hit-feedback`: 边界碰撞的触发位置修改，四边统一在地图实际边缘触发

## Impact

- 修改 `src/game/Game.js` 中的 `updatePlayerBullets()` 和 `updateEnemyBullets()` 边界检查逻辑
- 修改第1331行 hit effect 类型