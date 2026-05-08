## 背景

BattleCity2.0 项目的文档目前散落在多个位置的不同文件中，导致难以理解整体文档结构并保持一致性。项目已有 OpenSpec 设置（`openspec/` 目录）但为空。

当前文档结构：
- **根目录**：`SPEC.md`、`README.md`、`BattleCity_AI_Assignment_Spec.md`、`差异分析报告.md`
- **docs/**：`SPEC.detailed.md`、`SPEC.verification.md`、`UI.verification.md`、`DIFF.comparison.md`、`OpenSpec.manifest.md`
- **根目录**：`CHANGELOG.md`、`CONTRIBUTING.md`

## 目标 / 非目标

**目标：**
- 将所有项目文档整合到 OpenSpec 结构中
- 创建清晰、可导航的文档，按领域组织（game-core、ai-behavior、verification）
- 保持规格与实现之间的完整可追溯性
- 确保重组后所有文档仍可访问

**非目标：**
- 重写或大幅修改文档内容
- 创建除整合外的新的规格产物
- 实现任何代码更改
- 修改 OpenSpec 工具本身

## 决策

### 1. 两层规格结构

将规格组织为两个层级：
- **`specs/`**：代表当前期望状态的主规格
- **`changes/`**：修改规格的变更提案（包含用于更新规格的 `specs/` 子目录）

**理由：** 这遵循 OpenSpec 规范，其中 `specs/` 是事实来源，`changes/` 捕获演进路径。

### 2. 按领域组织规格

按领域而非按文档类型组织规格：

```
specs/
├── game-core/        # 核心游戏机制（坦克、子弹、碰撞、关卡）
├── ai-behavior/      # 敌方AI和游戏逻辑
├── audio/            # 声音系统
├── renderer/         # 图形和渲染
└── verification/     # 测试和验收标准
```

**理由：** 领域组织使查找相关规格和理解依赖关系更容易。

### 3. 在归档中保留原文档

整合后，将原文档移至 `docs/archive/` 而非删除。

**理由：** 保留历史并允许回滚。文档明确标记为已归档。

### 4. 规格内容合并策略

整合文档时：
- **合并** 覆盖相同范围的文档（例如 `SPEC.md` + `SPEC.detailed.md` → `game-core/spec.md`）
- **分离** 目的不同的文档（例如验收标准 → `verification/spec.md`）
- **引用** 仅外部文档（例如 `差异分析报告.md` → `game-core/diffs/reference.md`）

**理由：** 减少重复同时保留不同的视角和目的。

### 5. 保持 README 作为入口

维护根目录的 `README.md` 作为项目入口，但更新以引用 OpenSpec 结构。

**理由：** README 是项目发现的约定。指向 OpenSpec 文档可维护可用性。

## 风险 / 权衡

**风险：重组过程中文档丢失**
→ 缓解措施：先归档，验证所有内容在新结构中表示后再考虑移除文档

**风险：破坏对原文档路径的外部引用**
→ 缓解措施：更新 README 以明确指向新位置；在归档目录中考虑重定向提示

**权衡：一些文档覆盖多个领域**
→ 可接受：按主要目的主分类，必要时交叉引用