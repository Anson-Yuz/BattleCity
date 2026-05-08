## 1. 出生点碰撞校验函数

- [x] 1.1 添加 `isValidSpawnPoint(x, y)` 函数检测位置是否可生成坦克
- [x] 1.2 添加 `findValidSpawnPoint(spawnX, spawnY, preferredDir)` 查找最近有效位置

## 2. 敌人生成调用校验

- [x] 2.1 修改 `spawnEnemy()` 调用 `findValidSpawnPoint()` 校验出生点
- [x] 2.2 确保敌人使用校验后的有效位置生成

## 3. 玩家重生调用校验

- [x] 3.1 检查玩家重生逻辑（`playerHit()` 中的重生代码）
- [x] 3.2 重生时调用校验确保重生点有效
