# Implementation Tasks - Pixel-Perfect Bug Fixes

## 1. 验证现有修复

- [x] 1.1 验证 `isSpawnPointSafe()` 和 `findSafeSpawnPoint()` 逻辑正确
  - 实现: 检查出生点及周围8格障碍物(T_STEEL/T_WATER/T_BRICK≥2子块)
- [x] 1.2 验证 `checkTankCollisions()` AABB碰撞分离正确
  - 实现: 14×14碰撞箱，按较小重叠方向分离
- [x] 1.3 验证 `spawnImmune` 2帧预热期正确
  - 实现: 创建时=SPAWN_IMMUNE_FRAMES=2，每帧递减，碰撞时检查
- [x] 1.4 验证基地3×3布局和鹰标位置正确
  - 实现: 基地在y=10-12, x=5-7，鹰标在中央(6,11)
- [x] 1.5 验证子弹击中鹰标触发GAME_OVER
  - 实现: 击中T_BASE → baseAlive=false → checkLose() → GAME_OVER

## 2. Sprite渲染启用

- [ ] 2.1 启用 `SpriteManager.loaded = true`
  - 状态: SpriteManager在加载成功时自动设置loaded=true
- [ ] 2.2 验证 Miscellaneous.png (256×439) 坐标布局正确
- [ ] 2.3 验证 Ground.png 地形sprite坐标正确
- [ ] 2.4 验证 Tanks.png 坦克sprite坐标正确
- [ ] 2.5 测试并修复任何sprite显示错误

## 3. 敌人生成清理（如果需要）

- [x] 3.1 验证敌人生成时是否需要清理周围砖墙
  - 实现: updateSpawns()中清除出生点的砖墙
- [x] 3.2 扩展 `updateSpawns()` 清理周围障碍物
  - 实现: 出生点是砖墙时清除该tile

## 4. 砖墙破坏验证

- [x] 4.1 验证逐8×8子块闪烁消失逻辑
  - 实现: hitBrickSubBlock()确定被击中子块，标记闪烁状态(2)
- [x] 4.2 验证1帧闪烁时间正确
  - 实现: updateBrickFlash()每帧将闪烁(2)转为消失(0)
- [x] 4.3 验证强化子弹摧毁2个子块逻辑
  - 实现: count>1时随机摧毁一个相邻子块

## 5. 爆炸效果验证

- [x] 5.1 验证子弹击中墙壁爆炸效果
  - 实现: hitBrickSubBlock()后调用addExplosion()
- [x] 5.2 验证子弹超出边界爆炸效果
  - 实现: 玩家子弹595行，敌方子弹773行调用addExplosion()
- [ ] 5.3 验证坦克摧毁爆炸5帧序列

## 6. 全面测试

- [ ] 6.1 测试敌人生成不在障碍物内
- [ ] 6.2 测试坦克碰撞不重叠
- [ ] 6.3 测试子弹击中基地鹰标GAME_OVER
- [ ] 6.4 测试与原版Battle City视觉一致性

## 验证摘要

### 已验证正确实现 (代码审查)
- [x] 敌人生成安全检测 (isSpawnPointSafe/findSafeSpawnPoint)
- [x] 坦克AABB碰撞分离 (checkTankCollisions)
- [x] 敌人生成预热期 (spawnImmune=2帧)
- [x] 基地3×3布局 (鹰标中央+砖墙底座)
- [x] 基地伤害判定 (baseAlive → GAME_OVER)
- [x] 砖墙逐子块破坏 (hitBrickSubBlock + updateBrickFlash)
- [x] 边界爆炸效果 (addExplosion)

### 待浏览器测试验证
- [ ] Sprite渲染是否正常工作 (界面太简陋问题)
- [ ] 坦克爆炸5帧动画
- [ ] 实际游戏体验验证

## 关键代码位置

| 功能 | 文件位置 |
|------|----------|
| 敌人生成安全检测 | Game.js:844-892 |
| 坦克碰撞分离 | Game.js:1151-1202 |
| 预热期处理 | Game.js:714, 954, 1106 |
| 基地3×3布局 | Game.js:85-87 (第1关地图) |
| 基地伤害判定 | Game.js:636-646 (玩家子弹), 803-805 (敌方子弹) |
| 砖墙子块破坏 | Game.js:1252-1299 |
| 砖墙闪烁更新 | Game.js:1305-1323 |
| 边界爆炸 | Game.js:595 (玩家), 773 (敌方) |
