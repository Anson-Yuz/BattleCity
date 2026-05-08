## Why

通过自动化测试和对比 `openspec/specs/game-core/diffs/original-comparison.md`，发现当前实现与原版FC/Battle City存在多处差异。需要系统性修复这些差异以达到 authentic 复刻目标。

## What Changes

- **HUD高度修正**: 从24px改为16px，地图起点从Y=24改为Y=16（原版FC精确布局）
- **PAUSED遮罩透明度**: 从0.7改为0.5（匹配原版FC ~0.5）
- **敌人AI玩家追踪**: 添加80%概率朝向玩家移动（原版FC行为）
- **爆炸动画优化**: 改进帧动画时序更贴近原版
- **修复测试超时问题**: 调整长时间测试的timeout配置

## Capabilities

### New Capabilities
（无）

### Modified Capabilities
- **game-core**: 更新以下Requirement以匹配原版FC实际行为
  - HUD高度16px（原版精确布局）
  - PAUSED状态遮罩透明度0.5（原版视觉）
  - 敌方AI增加玩家追踪行为（80%概率）

## Impact

- 修改 `src/game/Game.js` 中的 HUD_HEIGHT、renderPause()、updateEnemies()
- 修改测试文件 timeout 配置
- 更新 `openspec/specs/game-core/spec.md` 规格文档以反映正确要求