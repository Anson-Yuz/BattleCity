## 1. 创建规格目录结构

- [ ] 1.1 创建 `openspec/specs/game-core/` 目录
- [ ] 1.2 创建 `openspec/specs/ai-behavior/` 目录
- [ ] 1.3 创建 `openspec/specs/audio/` 目录
- [ ] 1.4 创建 `openspec/specs/renderer/` 目录
- [ ] 1.5 创建 `openspec/specs/verification/` 目录
- [ ] 1.6 创建 `openspec/specs/game-core/diffs/` 目录用于差异分析
- [ ] 1.7 创建 `openspec/changes/organize-docs/specs/game-core/` 目录用于变更产物

## 2. 创建索引文档

- [ ] 2.1 创建 `openspec/manifest.md` 作为文档索引
- [ ] 2.2 列出所有规格及其描述和关系
- [ ] 2.3 记录旧文档的归档位置

## 3. 创建游戏核心规格

- [ ] 3.1 创建 `openspec/specs/game-core/spec.md` 整合：
  - 来自 `SPEC.md` 和 `SPEC.detailed.md` 的画布/分辨率规格
  - 坦克物理和属性
  - 子弹机制
  - 地图元素和地形类型
  - 关卡设计（3关）
  - 控制映射

## 4. 创建AI行为规格

- [ ] 4.1 创建 `openspec/specs/ai-behavior/spec.md` 涵盖：
  - 敌方坦克类型（5种）
  - AI决策
  - 生成/波次系统
  - 道具系统
  - 游戏状态机

## 5. 创建音频规格

- [ ] 5.1 创建 `openspec/specs/audio/spec.md` 记录：
  - Web Audio API 实现
  - 音效类型（8种）
  - 频率和持续时间规格
  - 音频播放触发器

## 6. 创建渲染器规格

- [ ] 6.1 创建 `openspec/specs/renderer/spec.md` 涵盖：
  - 画布设置 (256x240)
  - 精灵渲染
  - HUD 布局
  - 动画帧
  - 调色板

## 7. 创建验收规格

- [ ] 7.1 创建 `openspec/specs/verification/spec.md` 包含：
  - 功能验收标准（来自 `SPEC.verification.md` 的63个检查点）
  - UI验收标准（来自 `UI.verification.md` 的57个检查点）
  - 测试场景

## 8. 创建差异参考

- [ ] 8.1 将 `差异分析报告.md` 复制到 `openspec/specs/game-core/diffs/original-comparison.md`
- [ ] 8.2 更新对新文档位置的内部引用

## 9. 归档原文档

- [ ] 9.1 创建 `docs/archive/` 目录
- [ ] 9.2 将 `docs/SPEC.detailed.md` 移至 `docs/archive/`
- [ ] 9.3 将 `docs/SPEC.verification.md` 移至 `docs/archive/`
- [ ] 9.4 将 `docs/UI.verification.md` 移至 `docs/archive/`
- [ ] 9.5 将 `docs/DIFF.comparison.md` 移至 `docs/archive/`
- [ ] 9.6 将 `docs/OpenSpec.manifest.md` 移至 `docs/archive/`
- [ ] 9.7 将 `docs/UI.verification.html` 移至 `docs/archive/`
- [ ] 9.8 将 `SPEC.md` 移至 `docs/archive/`
- [ ] 9.9 将 `BattleCity_AI_Assignment_Spec.md` 移至 `docs/archive/`
- [ ] 9.10 将 `差异分析报告.md` 移至 `docs/archive/`

## 10. 更新项目入口

- [ ] 10.1 更新 `README.md` 以引用 OpenSpec 文档结构
- [ ] 10.2 将 `CHANGELOG.md` 和 `CONTRIBUTING.md` 保留在根目录
- [ ] 10.3 创建 `docs/archive/README.md` 解释归档文档

## 11. 验证 OpenSpec 结构

- [ ] 11.1 运行 `openspec validate` 验证结构
- [ ] 11.2 验证所有规格可访问且格式正确
- [ ] 11.3 确保变更提案引用正确