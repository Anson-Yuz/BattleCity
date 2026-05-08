# 变更提案：整理项目文档到 OpenSpec 规范

## 为什么

BattleCity2.0 项目的文档散落在多个位置和格式中：
- 根目录：`SPEC.md`、`README.md`、`BattleCity_AI_Assignment_Spec.md`、`差异分析报告.md`
- `docs/`：`SPEC.detailed.md`、`SPEC.verification.md`、`UI.verification.md`、`DIFF.comparison.md`、`OpenSpec.manifest.md`
- 根目录：`CHANGELOG.md`、`CONTRIBUTING.md`

这种散落的结构导致以下问题：
1. 难以理解文档之间的关系
2. 更新时难以保持一致性
3. 无法确定哪些文档是权威的
4. 文档导航效率低下

## 变更内容

### 1. 建立 OpenSpec 目录结构

```
openspec/
├── specs/                    # 主规格文档
│   ├── game-core/           # 核心游戏规格
│   │   └── spec.md
│   ├── ai-behavior/         # 敌方AI规格
│   │   └── spec.md
│   └── verification/        # 验收标准
│       └── spec.md
├── changes/                 # 变更提案
│   └── organize-docs/      # 本变更
│       ├── proposal.md
│       ├── design.md
│       ├── tasks.md
│       └── specs/           # 本次变更的规格产物
│           └── game-core/  # 从本次变更更新的规格
│               └── spec.md
└── archive/                 # 历史变更
```

### 2. 整合现有文档

| 原位置 | 文档类型 | 新位置 |
|--------|----------|--------|
| `SPEC.md` | 项目概述 | `openspec/specs/game-core/spec.md` |
| `docs/SPEC.detailed.md` | 技术规格 | `openspec/specs/game-core/spec.md`（合并） |
| `docs/SPEC.verification.md` | 验收标准 | `openspec/specs/verification/spec.md` |
| `docs/DIFF.comparison.md` | 差异分析 | `openspec/specs/game-core/diffs/` |
| `BattleCity_AI_Assignment_Spec.md` | 需求文档 | `openspec/specs/game-core/assignment.md` |
| `docs/OpenSpec.manifest.md` | 项目索引 | `openspec/manifest.md` |

### 3. 创建规范驱动的产物

`openspec/specs/` 下的每个规格遵循 OpenSpec 产物格式：
- **Context**：背景和当前状态
- **Goals/Non-Goals**：明确的作用域定义
- **Decisions**：关键设计决策及理由
- **Risks/Trade-offs**：已知问题和缓解措施

### 4. 归档旧文档

整合后：
- 将原文档移至 `docs/archive/`
- 保留 `README.md` 作为项目入口（指向 OpenSpec）
- 保留 `CHANGELOG.md` 和 `CONTRIBUTING.md` 在根目录

## 能力

- **文档组织**：清晰、可导航的结构，符合 OpenSpec 规范
- **规格整合**：将重复内容合并为统一规格
- **可追溯性**：每次规格变更可通过 `openspec/changes/` 追溯

## 影响

### 新增文件
- `openspec/manifest.md` - 项目文档索引
- `openspec/specs/game-core/spec.md` - 合并后的游戏规格
- `openspec/specs/ai-behavior/spec.md` - 敌方AI规格
- `openspec/specs/verification/spec.md` - 验收标准
- `openspec/changes/organize-docs/` - 包含完整产物的本次变更

### 修改文件
- `openspec/.openspec.yaml` - 更新以引用新结构
- `README.md` - 更新以指向 OpenSpec 文档

### 归档文件
- 所有原文档移至 `docs/archive/`