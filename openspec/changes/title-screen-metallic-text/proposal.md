## Why

当前标题画面未能还原FC原版的金属立体字效果，与game-ui-elements.html规格存在差距。需要增强标题界面视觉表现，致敬1985原版。

## What Changes

- 实现 "BATTLE CITY" 金属立体字效果（白色渐变 + 阴影）
- 显示 "1985" 副标题
- 显示 "© BANDAI 1985" 版权信息
- PRESS SPACE TO START 闪烁动画（1.2秒周期）
- 左侧显示玩家坦克（绿色），右侧显示敌方坦克（红色）
- 坦克使用 spriteManager 渲染，带履带动画
- 扫描线复古效果背景

## Capabilities

### New Capabilities
- `title-screen`: 标题界面完整规格，包含金属字效、精灵渲染、闪烁动画

### Modified Capabilities
- `renderer`: 修改标题界面渲染规格，添加金属字效要求

## Impact

- `src/game/Game.js`: renderTitle() 方法增强
- `openspec/changes/enhance-gameplay-visual-feedback/specs/renderer/spec.md`: 更新规格文档
