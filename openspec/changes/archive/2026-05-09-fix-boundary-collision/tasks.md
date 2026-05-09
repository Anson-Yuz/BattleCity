## 1. 修复玩家子弹边界碰撞检测

- [ ] 1.1 修改 updatePlayerBullets() 中边界检查条件，使用 MAP_BOUNDARY_X = 210 和 MAP_BOUNDARY_Y = 210 替代 WIDTH/HEIGHT

## 2. 修复敌人子弹边界碰撞检测

- [ ] 2.1 修改 updateEnemyBullets() 中边界检查条件，使用 MAP_BOUNDARY_X = 210 和 MAP_BOUNDARY_Y = 210 替代 WIDTH/HEIGHT

## 3. 修复坦克击中特效类型

- [ ] 3.1 修改第1331行，将 'boundary' 改为 'tank_hit'

## 4. 验证测试

- [ ] 4.1 启动开发服务器测试四边边界命中特效是否正常显示