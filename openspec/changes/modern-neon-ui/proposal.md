## Why

原版 Battle City (1985) 的 UI 简洁但缺乏视觉冲击力。需要打造一个**精致像素艺术 + 现代霓虹赛博朋克**风格的 UI，在保持 16-bit 复古感的同时，提供超越原版的视觉震撼和艺术表现。

## What Changes

- **标题画面**：像素坦克霓虹动画 + 扫描线光晕效果
- **HUD 界面**：霓虹配色 + 扫描线纹理 + 动态光效
- **状态覆盖层**（暂停/游戏结束）：霓虹呼吸边框 + 文字脉冲动画
- **道具图标**：霓虹光晕像素图标 + 动态闪烁效果
- **爆炸特效**：霓虹渐变 + 粒子扩散 + 电子噪声风格
- **菜单选项**：发光选中框 + 星星拖尾动画

## Capabilities

### New Capabilities

- `neon-renderer`: 霓虹渲染系统 - 管理所有 UI 元素的霓虹光效、扫描线、脉冲动画
- `pixel-font`: 像素字体渲染器 - 支持多层次描边和发光效果
- `ui-animation`: UI 动画系统 - 呼吸灯、闪烁、脉冲等动画效果

### Modified Capabilities

- `game-core`: 更新 HUD 渲染逻辑以支持新视觉系统
- `renderer`: 扩展渲染器以支持霓虹特效和动态元素

## Impact

- 新增 `src/renderer/NeonRenderer.js` - 霓虹渲染引擎
- 新增 `src/renderer/PixelFont.js` - 像素字体系统
- 修改 `src/renderer/Renderer.js` - 集成霓虹效果
- 修改 `src/game/Game.js` - HUD 和状态画面使用新渲染器
- 修改 `src/game/SoundManager.js` - 视觉反馈同步音效