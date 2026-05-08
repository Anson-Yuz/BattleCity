# 地图地形 UI 重构

## Why

当前地形砖墙视觉效果简陋，需要按照 `game-ui-elements.html` 实现像素级精确的地形砖墙渲染，增加光影质感和真实感。

## What Changes

- **Brick (砖墙)**: 橙棕色，16x16，4个 8x8 子块组成，支持逐块破坏
- **Steel (钢铁墙)**: 金属灰色，16x16，带铆钉和斜面高光
- **Water (水域)**: 蓝色动画，16x16，波纹效果
- **Forest (森林)**: 绿色树林，16x16，子弹可穿透
- **Ice (冰面)**: 浅蓝色，16x16，坦克滑动效果

## Capabilities

### New Capabilities
- `terrain-tiles-ui`: 定义6种地形砖块的完整视觉渲染规格

### Modified Capabilities
- `renderer`: 更新地形渲染规格

## Impact

- `src/renderer/Renderer.js` - 地形渲染逻辑
- `openspec/capabilities/renderer/spec.md` - 更新地形规范