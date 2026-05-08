## 1. 标题画面 (title-screen)

- [x] 1.1 增强 renderTitle() 金属字效果（线性渐变 + 阴影偏移）
- [x] 1.2 实现 PRESS SPACE 闪烁动画（Math.sin(frame * 0.08)）
- [x] 1.3 添加复古扫描线背景效果

## 2. 游戏HUD (hud)

- [x] 2.1 实现 renderHUD() 四面板布局
- [x] 2.2 实现分数绿色等宽数字样式
- [x] 2.3 实现生命坦克图标绘制
- [x] 2.4 实现关卡徽章绿色渐变样式

## 3. 游戏状态 (game-states)

- [x] 3.1 实现 renderRoundStart() Countdown脉冲动画
- [x] 3.2 实现 renderPause() Pause闪烁效果
- [x] 3.3 实现 renderClear() Stage Clear绿色发光
- [x] 3.4 实现 renderGameOver() Game Over红色闪烁

## 4. 道具系统 (powerups)

- [x] 4.1 实现 STAR 星星绘制（五角星 + 黄色发光）
- [x] 4.2 实现 BOMB 炸弹绘制（深色球体 + 火花）
- [x] 4.3 实现 CLOCK 时钟绘制（表盘 + 时针分针）
- [x] 4.4 实现 HELMET 头盔绘制（半圆 + 底座）
- [x] 4.5 实现 SHOVEL 铁锹绘制（棕色柄 + 灰色头）
- [x] 4.6 实现 TANK 坦克绘制（绿色车身 + 履带）

## 5. 地图地形 (terrain)

- [x] 5.1 增强 _drawBrickFallback() 4行4列砖块 + 灰缝
- [x] 5.2 增强 _drawSteelFallback() 4板块 + 铆钉 + 接缝
- [x] 5.3 增强 _drawWaterFallback() 波浪动画效果
- [x] 5.4 增强 _drawForestFallback() 草叶摇曳动画
- [x] 5.5 增强 _drawIceFallback() 放射裂纹 + 闪烁
- [x] 5.6 增强 _drawBaseFallback() 雄鹰/钢铁基地

## 6. 敌方坦克 (enemy-tanks)

- [x] 6.1 实现 _drawEnemyTank() 通用结构（履带+车身+炮塔）
- [x] 6.2 为5种类型设置正确颜色（灰/蓝/绿/深蓝/红）

## 7. 子弹类型 (bullets)

- [x] 7.1 增强玩家子弹发光效果（黄色 + shadowBlur）
- [x] 7.2 增强敌方子弹发光效果（橙黄色）
- [x] 7.3 实现穿透弹青色光环效果

## 8. 爆炸动画 (explosions)

- [x] 8.1 实现4阶段渐进爆炸（白→黄→橙→消散）
- [x] 8.2 实现金属火花特效（12条扩散线）
- [x] 8.3 实现穿甲裂纹特效（6条放射裂纹）
- [x] 8.4 实现墙壁碎裂特效（碎片下落）
- [x] 8.5 实现钢铁弹开特效（圆环扩散）

## 9. 验证测试

- [ ] 9.1 运行游戏验证所有UI元素显示
- [ ] 9.2 确认金属字渐变效果
- [ ] 9.3 确认动画流畅性（60fps）
- [ ] 9.4 确认sprite fallback正常
