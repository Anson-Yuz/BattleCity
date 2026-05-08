## Why

当前实现与原始 1985 FC 版 Battle City 存在显著差异，需要系统性地复刻原版行为，确保 authentic 体验。

## What Changes

- 修正画布分辨率为精确 256x240（当前可能不匹配）
- 修正坦克速度为原版数值
- 修正子弹速度与射击间隔
- 修正敌方 AI 行为模式
- 修正道具掉落率和效果
- 修正关卡布局为原版对称设计
- 移除现代增强功能，回归原版限制

## Capabilities

### New Capabilities
- `ai-behavior`: 敌方 AI 决策逻辑和生成规则
- `audio`: 8 种音效的频率和触发时机
- `renderer`: 精确像素级渲染和精灵管理
- `verification`: 63 项功能验收标准和测试场景

### Modified Capabilities
- `game-core`: 全面修订所有数值和行为以匹配原版 FC 规格

## Impact

- 影响所有游戏核心逻辑
- 影响渲染系统
- 影响音频系统
- 影响输入处理
