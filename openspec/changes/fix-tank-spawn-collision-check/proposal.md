## Why

坦克出生点缺少碰撞检测，导致敌方和我方坦克可能直接刷新在砖墙内部，出生后被卡死无法移动。

## What Changes

### 坦克生成前碰撞校验
- 敌方坦克生成前检测出生点是否有效
- 如出生点被墙体阻挡，查找附近最近的有效空地
- 玩家坦克重生时同样校验出生点

### 有效出生点查找算法
- 从原始出生点开始向四周扩展搜索
- 优先查找与玩家位置方向一致的方向
- 确保找到的位置可以容纳14×14碰撞箱

## Capabilities

### Modified Capabilities

- `collision-system`: 添加 `isValidSpawnPoint(x, y)` 函数
- `game-core`: 坦克生成时调用出生点校验

## Impact

- `src/game/Game.js` - spawnEnemy、initLevel、playerHit重生函数
