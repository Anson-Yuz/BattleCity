## 1. 更新 OpenSpec 渲染规格

- [ ] 1.1 在 `openspec/capabilities/renderer/spec.md` 添加6种道具规范
- [ ] 1.2 更新 `openspec/manifest.md` 记录变更

## 2. 实现道具容器

- [ ] 2.1 在 `Renderer.js` 创建 `renderPowerupContainer()` 方法
- [ ] 2.2 实现统一尺寸 40x40px 画布
- [ ] 2.3 实现边框和背景样式
- [ ] 2.4 实现光泽扫光动画

## 3. 实现 6 种道具渲染

- [ ] 3.1 实现 `renderStar()` - 金黄五角星
- [ ] 3.2 实现 `renderBomb()` - 黑球 + 火焰
- [ ] 3.3 实现 `renderClock()` - 白色表盘
- [ ] 3.4 实现 `renderHelmet()` - 金色弧形护盾
- [ ] 3.5 实现 `renderShovel()` - 棕色铁锹
- [ ] 3.6 实现 `renderTank()` - 绿色小坦克

## 4. 集成到游戏

- [ ] 4.1 修改道具生成逻辑使用新渲染方法
- [ ] 4.2 测试道具拾取视觉反馈

## 5. 验证实现

- [ ] 5.1 对比 `game-ui-elements.html` 检查还原度
- [ ] 5.2 测试所有6种道具显示