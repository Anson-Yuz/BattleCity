# HUD 战术风格数字面板重构

## Why

当前 HUD 使用简陋的文字显示，缺乏视觉层次感和战术美学。需要按照 `game-ui-elements.html` 中定义的战术风格数字面板进行重构，提升游戏界面的专业感和可读性。

## What Changes

- **SCORE/ HIGH 面板**: 黑色半透明背景 + 金色数字，tabular-nums 等宽字体
- **LV (关卡) 面板**: 绿色军旅风格徽章样式，显示 "STAGE X"
- **LIVES (生命) 面板**: 使用坦克小图标替代数字
- **面板边框**: 2px #333 边框，4px 圆角，深色军用质感
- **整体布局**: 四面板水平排列，等间距分布

## Capabilities

### New Capabilities
- `hud-tactical-panel`: 定义战术风格 HUD 的完整视觉规范，包括面板尺寸、颜色、字体、图标绘制规则

### Modified Capabilities
- `renderer`: 更新 HUD 渲染需求，从简单文字改为战术面板样式

## Impact

- `src/renderer/Renderer.js` - HUD 渲染逻辑修改
- `openspec/capabilities/renderer/spec.md` - 更新 HUD 布局规范