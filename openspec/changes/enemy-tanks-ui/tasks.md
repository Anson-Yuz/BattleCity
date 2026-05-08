## 1. 更新 OpenSpec 渲染规格

- [ ] 1.1 更新 `openspec/capabilities/renderer/spec.md` 统一坦克规范
- [ ] 1.2 更新 `openspec/manifest.md` 记录变更
- [ ] 1.3 标记冲突解决：以 `tank-ui-designs-v2.html` 为主方案

## 2. 实现统一坦克绘制函数

- [ ] 2.1 在 `Renderer.js` 创建 `drawTank()` 基础函数
- [ ] 2.2 实现 `shadeColor()` 颜色计算函数
- [ ] 2.3 实现履带结构（两侧 5x24px）
- [ ] 2.4 实现车身结构（18x18px）
- [ ] 2.5 实现炮塔结构（12x12px + 4x12px 炮管）
- [ ] 2.6 实现履带动画帧计算

## 3. 实现敌方坦克配色

- [ ] 3.1 定义 `ENEMY_COLORS` 常量：#888888, #666666, #444444
- [ ] 3.2 实现 Light 坦克（#888888）
- [ ] 3.3 实现 Speed 坦克（#666666）
- [ ] 3.4 实现 Medium 坦克（#888888）
- [ ] 3.5 实现 Heavy 坦克（#666666）
- [ ] 3.6 实现 Red 坦克（#888888）

## 4. 实现我方坦克配色

- [ ] 4.1 定义 `PLAYER_COLORS` 常量：#c19a6b, #daa520, #8b7355
- [ ] 4.2 实现正常状态坦克（#c19a6b）
- [ ] 4.3 实现金色状态坦克（#daa520）
- [ ] 4.4 实现深色状态坦克（#8b7355）

## 5. 实现击中效果

- [ ] 5.1 实现 `drawHitSpark()` - 金属火花
- [ ] 5.2 实现 `drawHitArmor()` - 穿甲裂纹
- [ ] 5.3 实现 `drawHitDestroy()` - 击毁爆炸
- [ ] 5.4 实现 `drawHitWall()` - 墙壁碎裂

## 6. 实现爆炸效果

- [ ] 6.1 实现 `drawExplosionClassic()` - 经典爆炸
- [ ] 6.2 实现 `drawExplosionHeavy()` - 重磅爆破
- [ ] 6.3 实现 `drawExplosionFlash()` - 闪光冲击
- [ ] 6.4 实现 `drawExplosionSmoke()` - 烟雾弥漫

## 7. 验证实现

- [ ] 7.1 对比 `tank-ui-designs-v2.html` 检查还原度
- [ ] 7.2 测试敌方5种坦克显示
- [ ] 7.3 测试我方坦克显示
- [ ] 7.4 测试所有击中效果
- [ ] 7.5 测试所有爆炸效果