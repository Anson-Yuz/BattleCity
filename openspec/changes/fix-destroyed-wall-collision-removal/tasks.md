## 1. collidesMap 修复

- [x] 1.1 修改 `collidesMap()` 函数：当 `map[ty][tx] === T_BRICK` 时，同时检查 `brickStates` 是否存在该位置
- [x] 1.2 如果 `brickStates` 中不存在该位置，返回 `false`（无碰撞）

## 2. 子弹碰撞逻辑修复

- [x] 2.1 修改 `updatePlayerBullets()` 中子弹碰撞砖墙的判断逻辑
- [x] 2.2 如果 `map[ty][tx] === T_BRICK` 但 `brickStates` 中不存在该位置，视为空地穿透
- [x] 2.3 对敌人子弹 `updateEnemyBullets()` 做同样修改

## 3. 出生点校验增强

- [x] 3.1 修改 `isValidSpawnPoint()` 函数：同时检查 `map` 和 `brickStates`
- [x] 3.2 当 `map[ty][tx] === T_BRICK` 时，只有 `brickStates` 中存在该位置才视为阻挡
- [x] 3.3 确保敌人生成和玩家重生调用校验后的位置
