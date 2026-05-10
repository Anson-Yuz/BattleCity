# Battle City (1985) 项目提案

## Why

经典游戏 Battle City (1985) 是 80 后玩家的童年回忆，但原版 FC 硬件已难以获取。通过 AI 辅助，使用现代 Web 技术精确复刻这款游戏，既是对经典的致敬，也是学习规格驱动开发(OpenSpec)的实践机会。

## What Changes

### 新功能
- 3 个完整关卡，敌人数量逐关递增（20/30/40）
- 6 种道具系统（星星/炸弹/时钟/头盔/铁锹/坦克）
- 5 种敌方坦克类型，各有独特属性
- FC 2A03 音频芯片精确复刻音效
- 本地存档系统，支持最高分记录

### 架构改进
- 模块化设计，Game.js/Renderer.js/InputHandler.js/SoundManager.js 解耦
- OpenSpec 规格驱动开发，所有功能先规格后实现
- 逐像素碰撞检测，防止子弹穿透墙壁

## Capabilities

### New Capabilities
- `collision-system`: 子弹与墙壁/坦克的碰撞检测逻辑
- `powerup-system`: 道具生成、效果、消失机制
- `renderer`: Canvas 渲染系统（当前使用 fallback）

### Modified Capabilities
- `player-tank-control`: 玩家坦克控制已实现完整
- `enemy-ai`: 敌人AI行为已实现完整

## Impact

- 前端：纯 JavaScript + Canvas，无需后端
- 构建：Vite + Playwright E2E 测试
- 存档：localStorage 存储最高分和进度