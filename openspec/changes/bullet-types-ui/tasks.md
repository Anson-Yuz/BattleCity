## 1. 更新 OpenSpec 渲染规格

- [ ] 1.1 在 `openspec/capabilities/renderer/spec.md` 添加3种子弹规范
- [ ] 1.2 更新 `openspec/manifest.md` 记录变更

## 2. 实现子弹绘制函数

- [ ] 2.1 在 `Renderer.js` 创建 `drawBullet()` 基础函数
- [ ] 2.2 实现径向渐变效果
- [ ] 2.3 实现发光阴影
- [ ] 2.4 实现高光点

## 3. 实现 3 种子弹

- [ ] 3.1 实现 `drawPlayerBullet()` - 我方黄色子弹 #ffff00
- [ ] 3.2 实现 `drawEnemyBullet()` - 敌方金黄色子弹 #ffcc00
- [ ] 3.3 实现 `drawPierceBullet()` - 穿透青色子弹 #00ffff

## 4. 验证实现

- [ ] 4.1 对比 `game-ui-elements.html` 检查还原度
- [ ] 4.2 测试3种子弹显示效果