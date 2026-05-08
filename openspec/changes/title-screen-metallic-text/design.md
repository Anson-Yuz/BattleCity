## Context

标题画面是用户接触游戏的第一印象。当前实现基于game-ui-elements.html规格，需要最大程度还原FC原版金属立体字效果。

## Goals / Non-Goals

**Goals:**
- 实现白色/银色金属渐变字效
- 标题文字带阴影产生立体感
- PRESS SPACE TO START 闪烁动画
- 左侧玩家坦克（绿色），右侧敌方坦克（红色）
- 复古扫描线背景效果

**Non-Goals:**
- 不修改游戏核心逻辑
- 不改变菜单交互功能
- 不实现动态背景动画

## Decisions

1. **金属字效果实现**
   - 使用 `createLinearGradient` 实现白色→灰色渐变
   - 文字阴影使用 `fillText` 偏移绘制实现，无需 drop-shadow API
   - 字体使用 "Press Start 2P" 像素字体

2. **坦克渲染**
   - 优先使用 `spriteManager.drawPlayerTank()` / `drawEnemyTank()`
   - fallback 使用 `_drawTitleTank()` canvas 绘制
   - 履带动画帧率：每8帧切换

3. **闪烁动画**
   - 使用 `Math.sin(frame * 0.08)` 实现1.2秒周期
   - 透明度在 0.3~1.0 之间变化

## Risks / Trade-offs

- [Risk] 像素字体 "Press Start 2P" 可能未加载成功 → Mitigation: 使用 monospace fallback
- [Risk] sprite 加载失败 → Mitigation: 保留 fillRect fallback 实现
