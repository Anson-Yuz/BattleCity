## Why

砖墙被子弹击毁后，碰撞数据和地图数据没有正确同步：

1. **墙体消失但碰撞仍在**：砖墙4个子块全部破坏后，`map[ty][tx]` 设为 `T_EMPTY`，但 `brickStates` 中该位置的数据处理可能有问题，导致碰撞系统仍认为该位置有墙
2. **坦克仍生成在墙内**：敌我坦克出生点校验逻辑不完善，某些边缘情况未覆盖

这两个问题严重破坏游戏体验，必须修复。

## What Changes

### 1. 砖墙完全破坏时的碰撞数据同步
- 砖墙最后一子块被破坏时，同时从 `brickStates` 字典中删除该条目
- 确保 `collidesMap()` 和 `isValidSpawnPoint()` 访问该位置时正确返回空地
- 子弹击中已破坏砖墙位置时，应穿透而不被阻挡

### 2. 敌我坦克出生点碰撞校验增强
- 出生点检测需同时检查 `map` 和 `brickStates`
- 如果原始出生点被部分砖墙覆盖，查找周围最近的有效位置
- 确保找到的位置在 `map` 中为 `T_EMPTY` 且不在 `brickStates` 中

### 3. 子弹碰撞地图时的边界情况处理
- 子弹击中砖墙时，先检查 `brickStates` 中该位置是否还有剩余子块
- 如果 `brickStates` 中不存在该位置（已完全破坏），子弹应穿透
- 只对存在的砖墙进行碰撞处理

## Capabilities

### Modified Capabilities

- `collision-system`:
  - 修改 `collidesMap()` 函数：仅当 `map[ty][tx] === T_BRICK` 且 `brickStates` 中存在该位置时才返回碰撞
  - 修改子弹碰撞地图逻辑：已破坏的砖墙位置不再阻挡子弹
- `game-core`:
  - 修改敌人生成逻辑：出生点必须同时通过 `map` 和 `brickStates` 校验
  - 修改玩家重生逻辑：重生点校验覆盖所有墙体状态

## Impact

- `src/game/Game.js`:
  - `collidesMap()` 函数
  - `isValidSpawnPoint()` 函数
  - `updatePlayerBullets()` 子弹碰撞逻辑
  - `updateEnemyBullets()` 敌人子弹碰撞逻辑
  - `spawnEnemy()` 敌人生成逻辑
  - `playerHit()` 玩家重生逻辑
