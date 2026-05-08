# Implementation Tasks - Fix 6 Critical Bugs

## Bug 1: HUD布局修正 ✓

- [x] 1.1 HUD_HEIGHT 已为 16
- [x] 1.2 地图从 Y=16 开始
- [x] 1.3 HUD两行正确显示

## Bug 2: 砖墙破坏逻辑 ✓

- [x] 2.1 hitBrickSubBlock() 逐子块命中逻辑正确
- [x] 2.2 updateBrickFlash() 1帧闪烁→消失
- [x] 2.3 强化子弹摧毁2个子块逻辑
- [x] 2.4 renderBrickWithSubBlocks() 闪烁渲染

## Bug 3: 敌人出生点修正 ✓

- [x] 3.1 isSpawnPointSafe() 碰撞预检
- [x] 3.2 出生点有砖墙时"削墙"
- [x] 3.3 spawnImmune 2帧预热期

## Bug 4: 边界打击反馈 ✓

- [x] 4.1 玩家子弹超出边界爆炸
- [x] 4.2 敌方子弹超出边界爆炸

## Bug 5: 物理碰撞修正 ✓

- [x] 5.1 checkTankCollisions() AABB碰撞
- [x] 5.2 子弹互抵（同时消失）

## Bug 6: 基地与子弹伤害 ✓

- [x] 6.1 基地3×3布局（鹰标中央+砖墙底座）
- [x] 6.2 子弹击中基地鹰标触发GAME_OVER
- [x] 6.3 checkLose() 检测 baseAlive

## 视觉修正 ✓

- [x] 7.1 PAUSED遮罩透明度0.5
- [x] 7.2 Sprite渲染已启用

## 待验证测试

- [ ] 8.1 对照original-comparison.md逐项验收
- [ ] 8.2 测试砖墙逐子块破坏动画
- [ ] 8.3 测试敌人生成不卡墙
- [ ] 8.4 测试坦克碰撞不重叠
- [ ] 8.5 测试基地被击中GAME_OVER
