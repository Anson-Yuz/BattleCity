## Context

当前 BattleCity2.0 项目存在以下问题：
- 代码实现与原版FC游戏存在显著差异
- 文档结构混乱，缺乏统一管理
- 没有规格驱动的开发流程

项目已有 OpenSpec 结构，但需要建立完整的规格体系来约束实现。

## Goals / Non-Goals

**Goals:**
- 像素级精确复刻1985年FC版Battle City
- 建立完整的规格文档体系（game-core, ai-behavior, audio-system, renderer, verification）
- 通过OpenSpec管理所有变更，确保工程可持续性
- 实现63个功能检查点和57个UI验收项

**Non-Goals:**
- 不做功能增强或创意改编
- 不修改原版游戏机制
- 不添加原版不存在的功能

## Decisions

### 1. 规格文档结构

按领域分离规格：
- `game-core`: 核心游戏机制
- `ai-behavior`: 敌方AI和行为
- `audio-system`: 音频系统
- `renderer`: 渲染系统
- `verification`: 验收标准

**Rationale:** 分离关注点，便于单独验证和维护。

### 2. 开发流程

遵循 OpenSpec 标准流程：
1. Proposal → 2. Design → 3. Specs → 4. Tasks → 5. Apply

**Rationale:** 确保每个变更都有完整的设计和验证。

### 3. 规格验证

所有规格文档必须通过 `openspec validate` 验证才能应用。

**Rationale:** 确保规格格式正确、可执行。

### 4. 像素级精度

采用原始FC分辨率(256x240)和调色板，不做缩放或增强。

**Rationale:** 精确复刻是核心目标，像素级精度是基本要求。

## Risks / Trade-offs

**Risk: 规格文档与实现可能存在偏差**
→ Mitigation: 使用验收标准进行强制验证，每个功能必须通过对应检查点

**Risk: 原版规格数据可能不完整**
→ Mitigation: 参考多方资料（NES文档、TCRF、实际游戏截图）进行交叉验证

**Trade-off: 严格规格 vs 开发速度**
→ Acceptable: 对于精确复刻项目，规格优先是正确的权衡
