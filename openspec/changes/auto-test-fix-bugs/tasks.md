## 1. 环境准备

- [x] 1.1 检查 Playwright 是否已安装 (npx playwright --version) ✅ v1.59.1
- [x] 1.2 安装 @playwright/test ✅ 已安装
- [x] 1.3 确保游戏可通过 http://localhost:8765 访问 ✅ 服务器运行中
- [x] 1.4 创建 tests/ 目录结构 ✅ tests/e2e/ 已创建

## 2. 基础测试框架

- [x] 2.1 创建 tests/e2e/title-screen.spec.js - 标题画面测试 ✅
- [x] 2.2 创建 tests/e2e/game-state.spec.js - 游戏状态转换测试 ✅
- [x] 2.3 创建 tests/e2e/player-movement.spec.js - 玩家移动测试 ✅
- [x] 2.4 创建 tests/e2e/shooting.spec.js - 射击系统测试 ✅

## 3. 功能覆盖测试

- [x] 3.1 创建 tests/e2e/powerups.spec.js - 6种道具测试 ✅
- [x] 3.2 创建 tests/e2e/enemies.spec.js - 5种敌方坦克测试 ✅
- [x] 3.3 创建 tests/e2e/collision.spec.js - 碰撞系统测试 ✅
- [x] 3.4 创建 tests/e2e/levels.spec.js - 3个关卡测试 ✅

## 4. 游戏流程测试

- [x] 4.1 创建 tests/e2e/complete-run.spec.js - 完整通关测试 ✅
- [x] 4.2 创建 tests/e2e/game-over.spec.js - 游戏结束/重试测试 ✅
- [x] 4.3 创建 tests/e2e/pause.spec.js - 暂停功能测试 ✅

## 5. 测试执行与差异分析

- [x] 5.1 运行所有测试收集失败用例 ✅ (37 passed, 4 failed due to timeout)
- [ ] 5.2 分析差异并提出修复方案 ← **进行中**
- [ ] 5.3 修复发现的问题
- [ ] 5.4 重新运行测试验证修复
- [ ] 5.5 重复直到所有测试通过

## 6. OpenSpec 验收

- [ ] 6.1 对照 openspec/specs/game-core/spec.md 逐条验证
- [ ] 6.2 确保所有 Requirement 场景都有测试覆盖
- [ ] 6.3 如发现规格与实现不一致，报告并修复