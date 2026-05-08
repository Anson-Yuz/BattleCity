# 游戏状态画面重构

## Why

当前游戏状态画面（Countdown/Pause/Stage Clear/Game Over）使用简单文字显示，缺乏视觉冲击力和游戏氛围。需要按照 `game-ui-elements.html` 实现四种状态画面的完整视觉效果。

## What Changes

- **Countdown**: 大号数字 8rem，脉冲动画，背景径向渐变
- **Pause**: "PAUSE" 文字闪烁效果，半透明遮罩
- **Stage Clear**: 绿色渐变文字 + 发光动画，bonus 加分显示
- **Game Over**: 红色闪烁文字 + 闪烁动画

## Capabilities

### New Capabilities
- `game-state-screens`: 定义四种游戏状态画面的完整视觉规范

### Modified Capabilities
- `renderer`: 更新状态画面渲染规格

## Impact

- `src/renderer/Renderer.js` - 状态画面渲染逻辑
- `openspec/capabilities/renderer/spec.md` - 更新状态画面规范