## 1. NeonRenderer 核心类

- [ ] 1.1 创建 src/renderer/NeonRenderer.js
- [ ] 1.2 实现 neonRect() 霓虹矩形方法
- [ ] 1.3 实现 neonText() 发光文字方法
- [ ] 1.4 实现 drawScanline() 扫描线方法
- [ ] 1.5 实现 drawGlow() 光晕方法
- [ ] 1.6 添加 neonEnabled 开关和呼吸灯支持

## 2. PixelFont 字体系统

- [ ] 2.1 创建 src/renderer/PixelFont.js
- [ ] 2.2 实现 drawPixelText() 像素字体绘制
- [ ] 2.3 实现描边效果 (strokeColor)
- [ ] 2.4 实现闪烁和脉冲动画支持
- [ ] 2.5 实现 drawStar() 星星装饰

## 3. UI Animation 动画系统

- [ ] 3.1 创建 src/renderer/UIAnimation.js
- [ ] 3.2 实现 isBlinkFrame() 闪烁判断
- [ ] 3.3 实现 getBreathIntensity() 呼吸灯
- [ ] 3.4 实现 getShakeOffset() 震动效果
- [ ] 3.5 集成到 Game.js frame 计数器

## 4. 游戏 UI 更新 - 标题画面

- [ ] 4.1 重写 renderTitle() 使用霓虹渲染器
- [ ] 4.2 坦克图标添加光晕动画
- [ ] 4.3 标题文字添加扫描线和发光效果
- [ ] 4.4 PRESS ENTER 星星闪烁动画
- [ ] 4.5 版权信息现代风格

## 5. 游戏 UI 更新 - HUD

- [ ] 5.1 重写 renderHUD() 使用霓虹配色
- [ ] 5.2 添加扫描线纹理背景
- [ ] 5.3 SCORE/HI/ROUND 霓虹发光效果
- [ ] 5.4 生命图标渐变金色
- [ ] 5.5 敌人计数红色警告风格

## 6. 游戏 UI 更新 - 状态覆盖层

- [ ] 6.1 重写 renderPause() 霓虹呼吸边框
- [ ] 6.2 PAUSED 文字脉冲动画
- [ ] 6.3 重写 renderClear() 霓虹风格
- [ ] 6.4 重写 renderGameOver() 发光抖动效果

## 7. 道具和特效更新

- [ ] 7.1 重写 renderPowerup() 霓虹光晕图标
- [ ] 7.2 爆炸动画加入霓虹渐变色彩
- [ ] 7.3 子弹添加拖尾光效

## 8. 构建和测试

- [ ] 8.1 更新 build-game.js 包含新模块
- [ ] 8.2 重新打包 dist/game.js
- [ ] 8.3 运行 Playwright 测试验证
- [ ] 8.4 对比截图确认视觉效果提升