# 子弹类型 UI 规范

## Why

需要按照 `tank-ui-designs-v2.html` 和 `game-ui-elements.html` 定义子弹的统一渲染规范，包括敌我区分、发光效果和穿透弹特殊样式。

## What Changes

- **我方子弹**: 黄色 #ffff00，带黄色光晕
- **敌方子弹**: 金黄色 #ffcc00，带橙黄色光晕
- **穿透弹**: 青色 #00ffff，带青色光晕
- 所有子弹：径向渐变 + 高光点 + 发光阴影

## Capabilities

### New Capabilities
- `bullet-types-ui`: 定义3种子弹的完整视觉渲染规格

### Modified Capabilities
- `renderer`: 更新子弹渲染规格

## Impact

- `src/renderer/Renderer.js` - 子弹渲染逻辑
- `openspec/capabilities/renderer/spec.md` - 更新子弹规范