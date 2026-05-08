## 1. 更新 OpenSpec 渲染规格

- [ ] 1.1 在 `openspec/capabilities/renderer/spec.md` 添加 HUD 战术面板规范
- [ ] 1.2 更新 `openspec/manifest.md` 记录变更

## 2. 实现 Renderer HUD 渲染

- [ ] 2.1 修改 `src/renderer/Renderer.js` 的 `renderHUD()` 方法
- [ ] 2.2 实现四面板布局 HTML/CSS
- [ ] 2.3 实现 SCORE 面板（金色数字）
- [ ] 2.4 实现 HIGH 面板（白色数字）
- [ ] 2.5 实现 LV 面板（军旅风格绿色徽章）
- [ ] 2.6 实现 LIVES 面板（坦克图标）

## 3. 验证实现

- [ ] 3.1 启动开发服务器验证视觉效果
- [ ] 3.2 对比 `game-ui-elements.html` 检查还原度
- [ ] 3.3 测试不同分辨率下的适配