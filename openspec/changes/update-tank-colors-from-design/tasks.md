## 1. 更新 OpenSpec 渲染规格

- [ ] 1.1 更新 `openspec/capabilities/renderer/spec.md` 敌方坦克颜色为 #888888
- [ ] 1.2 更新 `openspec/capabilities/renderer/spec.md` 我方坦克颜色为 #c19a6b
- [ ] 1.3 添加颜色常量导出规范

## 2. 实现颜色常量模块

- [ ] 2.1 在 `src/renderer/Renderer.js` 导出 PLAYER_COLORS 和 ENEMY_COLORS
- [ ] 2.2 更新 SpriteManager.js 导出统一颜色常量

## 3. 更新 Fallback 渲染

- [ ] 3.1 更新 `Game.js` 的 `_drawPlayerFallback()` 使用 `drawTank()` + #c19a6b
- [ ] 3.2 更新 `Game.js` 的 `_drawEnemyFallback()` 使用 `drawTank()` + #888888
- [ ] 3.3 导入颜色常量到 Game.js