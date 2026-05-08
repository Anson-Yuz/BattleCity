# 坦克 UI 统一设计方案

## Why

需要按照 `tank-ui-designs-v2.html` 建立统一的坦克设计规范，整合敌方和我方坦克的主色调和设计风格。以此页面为主设计方案，其余页面色调若有冲突以此为准。

## What Changes

### 敌方坦克 - 复古灰色
- **Light**: #888888 (主色)
- **变体1**: #666666
- **变体2**: #444444
- 经典FC原版色调

### 我方坦克 - 沙漠沙色
- **主色**: #c19a6b (沙漠沙色)
- **变体1**: #daa520 (金色)
- **变体2**: #8b7355 (深沙色)
- 高对比度易辨识

### 通用坦克结构
- 履带部分（两侧 5x24px）
- 车身主体（18x18px）
- 炮塔底座（12x12px）
- 炮管（4x12px）
- 履带滚动动画

## Capabilities

### New Capabilities
- `tank-unified-design`: 统一的坦克设计规范（敌方+我方）

### Modified Capabilities
- `renderer`: 更新坦克渲染规格

## Impact

- `src/renderer/Renderer.js` - 坦克渲染逻辑
- `openspec/capabilities/renderer/spec.md` - 更新坦克规范
- 冲突解决: 以 `tank-ui-designs-v2.html` 为主方案