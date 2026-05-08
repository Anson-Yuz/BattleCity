# Proposal: Update Tank Colors from tank-ui-designs-v2

## Summary

根据 `tank-ui-designs-v2.html` 设计文档更新坦克颜色规格，确保敌方和我方坦克颜色统一使用该设计定义的配色方案。

## Problem Statement

当前 OpenSpec 中的坦克颜色规格与 `tank-ui-designs-v2.html` 设计文档不一致：
- 敌方坦克应使用复古灰色 #888888（而非原规格中的多彩）
- 我方坦克应使用沙漠沙色 #c19a6b（高对比度易辨识）

## Solution

更新 `openspec/capabilities/renderer/spec.md` 中的坦克颜色规格，并更新 `src/game/Game.js` 中的 fallback 渲染函数使用统一颜色常量。

## Changes

1. **OpenSpec 规格更新**
   - 敌方坦克：统一使用 #888888（复古灰）
   - 我方坦克：使用 #c19a6b（沙漠沙色）

2. **代码实现更新**
   - 导出统一颜色常量 `PLAYER_COLORS`, `ENEMY_COLORS`
   - 更新 `_drawPlayerFallback()` 使用 `drawTank()` + 正确颜色
   - 更新 `_drawEnemyFallback()` 使用统一灰色

3. **移除多余 fallback 函数**
   - 整合到 `drawTank()` 统一渲染函数

## References

- 设计文档：`tank-ui-designs-v2.html`
- 当前规格：`openspec/capabilities/renderer/spec.md`
- 实现文件：`src/game/Game.js`, `src/renderer/SpriteManager.js`