## Why

当前游戏缺少自动化测试覆盖，需要人工测试来发现bug效率低下。通过创建一个能自动遍历游戏所有状态的测试程序，可以系统性找出所有bug并验证修复效果。

## What Changes

- 创建 Playwright 自动测试程序，模拟玩家完整通关流程
- 覆盖所有游戏状态转换（标题→游戏中→暂停→游戏结束→重试）
- 测试所有5种敌方坦克类型的行为
- 测试所有6种道具的拾取效果
- 测试所有3个关卡的完成流程
- 验证与 openspec/specs/game-core/spec.md 的一致性

## Capabilities

### New Capabilities

- `auto-test`: 自动化游戏测试程序，覆盖正常游戏流程、边界情况和错误处理

## Impact

- 新增 `tests/auto-test.spec.js` Playwright 测试文件
- 修改 Game.js 添加测试可观测性接口（如需要）
- 依赖 Playwright 测试框架