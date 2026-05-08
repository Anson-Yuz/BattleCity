# Design: Update Tank Colors from tank-ui-designs-v2

## Context

`tank-ui-designs-v2.html` 定义了统一的坦克配色方案：
- 敌方坦克：复古灰色 #888888
- 我方坦克：沙漠沙色 #c19a6b

当前 renderer spec 中敌方坦克有多种颜色（Light灰/Speed蓝/Medium绿/Heavy深蓝），但设计文档要求统一复古灰。

## Goals

1. 更新 OpenSpec 规格使用设计文档中的统一颜色
2. 更新 Game.js fallback 渲染使用正确的坦克颜色
3. 导出统一颜色常量供外部使用

## Decisions

### 1. 颜色常量定义

```javascript
// 敌方坦克颜色 - 统一复古灰
ENEMY_COLORS = {
  NORMAL: '#888888',
  VARIANT: '#666666'
}

// 我方坦克颜色 - 沙漠沙色
PLAYER_COLORS = {
  NORMAL: '#c19a6b',
  GOLD: '#daa520',
  DARK: '#8b7355'
}
```

### 2. Fallback 渲染更新

更新 `_drawPlayerFallback()` 和 `_drawEnemyFallback()` 使用 `drawTank()` 函数配合正确颜色。

### 3. 规格更新

更新 `openspec/capabilities/renderer/spec.md` 中：
- Requirement: 敌方坦克配色（复古灰）
- Requirement: 我方坦克配色（沙漠沙色）

## Risks / Trade-offs

- 原版 FC 敌人有颜色区分，但设计文档要求统一灰色 → 遵循设计文档
- Fallback 使用代码绘制而非精灵图 → 确保 fallback 渲染正确