# 道具系统 UI 重构

## Why

当前道具系统视觉简陋，需要按照 `game-ui-elements.html` 实现6种原版道具的精细化渲染，增加光泽质感和动画效果，提升拾取道具时的视觉反馈。

## What Changes

- **Star (星星)**: 金黄色五角星，带光晕效果
- **Bomb (炸弹)**: 黑色球体 + 橙色火焰
- **Clock (时钟)**: 白色表盘 + 蓝色时间冻结效果
- **Helmet (头盔)**: 金色弧形护盾
- **Shovel (铁锹)**: 棕色手柄 + 灰色铲头
- **Tank (坦克)**: 绿色小型坦克

所有道具增加：光泽扫光动画、阴影效果、尺寸规范 40x40px

## Capabilities

### New Capabilities
- `powerup-system-ui`: 定义6种道具的完整视觉渲染规格

### Modified Capabilities
- `renderer`: 更新道具渲染规格

## Impact

- `src/renderer/Renderer.js` - 道具渲染逻辑
- `openspec/capabilities/renderer/spec.md` - 更新道具规范