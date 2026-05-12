# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 语言规则
- 始终使用中文进行所有解释、注释和交流
- 技术术语和代码标识符保持原始形式

## 项目概述
Battle City (1985) - 使用 JavaScript + HTML5 Canvas 精确复刻的经典游戏。完整实现3个关卡、5种敌人类型、道具系统和 8-bit 风格音效。

## 开发命令
```bash
npm run dev      # 启动开发服务器 (http://localhost:8080)
npm run build    # 构建生产版本到 dist/
npx playwright test  # 运行 E2E 测试
```

## 架构概览

### 核心文件
- `src/main.js` - 游戏入口，初始化各模块
- `src/game/Game.js` - **核心游戏逻辑**：所有游戏状态机、地图数据、敌人AI、碰撞检测、道具系统
- `src/renderer/Renderer.js` - 渲染器（转发给 Game 内部渲染）
- `src/renderer/SpriteManager.js` - 精灵图加载与绘制
- `src/input/InputHandler.js` - WASD/方向键/空格输入处理
- `src/game/SoundManager.js` - FC 2A03 音频芯片音效复刻

### 原版FC规格
- 画布: 256×240 像素
- 网格: 13×13 格，每格 16×16 像素
- 帧率: 60fps
- 砖墙由4个 8×8 子块组成，支持逐块破坏

### 游戏状态
`STATE.TITLE` → `STATE.ROUND_START` → `STATE.PLAYING` → `STATE.STAGE_CLEAR` / `STATE.GAME_OVER`

### 敌人类型
E_LIGHT(灰)、E_SPEED(蓝)、E_MEDIUM(绿)、E_HEAVY(蓝)、E_RED(红-必掉落道具)

### 关键系统
- **敌人生成**: 固定队列+配比，前3/10/17号坦克触发红色闪烁状态(必掉道具)
- **碰撞检测**: 玩家子弹4×4，坦克12×12，角落碰撞检测
- **坦克间碰撞**: AABB分离防止重叠
- **冰面滑动**: 保持方向滑行直到撞墙或离开冰面

---

## Karpathy 代码指南 (LLM 交互原则)

> 源自 Andrej Karpathy 关于大语言模型的洞察，以下原则用于提升 AI 辅助编码的效果。

### 1. 编码前先思考
- **分解问题**: 将问题拆分为更小、更易管理的部分，逐个击破
- **考虑上下文**: 明确使用的编程语言、库和框架
- **定义期望输出**: 尽可能具体地描述想要的输出

### 2. 具体且提供上下文
- **使用清晰简洁的语言**: 避免使用 AI 可能不理解的术语或俚语
- **提供示例**: 如有特定格式或风格要求，在提示中包含示例
- **包含相关代码片段**: 如需修改现有代码，附上相关代码

### 3. 迭代与优化
- **从简单提示开始**: 先用简单提示，然后逐步添加细节
- **尝试不同的提示**: 如未达预期，尝试改写或使用不同关键词
- **提供反馈**: 如代码有误，给出反馈帮助模型学习

### 4. 你才是专家
AI 是强大的工具，但不能替代有经验的开发者。始终审查 AI 生成的代码：

- **检查错误**: 使用前务必检查代码错误
- **测试代码**: 确保生成的代码按预期工作
- **化为己用**: 不要害怕修改代码以适应特定需求

---

## Quality Gateway - 100% 完成度保障机制

### 核心原则
**每次代码提交必须是 100% 完成状态**，不允许有未完成的工作。

### openspec 变更生命周期

| 状态 | 定义 | 允许操作 |
|------|------|----------|
| `in-progress` | 进行中 | 继续实现 |
| `complete` | 已完成（任务100%） | 可以归档 |
| `archived` | 已归档 | 只读 |

**只有归档到 `openspec/changes/archive/` 才算真正完成**

### 开发流程（强制）

```
/opsx:propose → /opsx:apply → 完成所有任务 → /opsx:archive → git commit
```

### 禁止的行为

- ❌ 不归档就 commit
- ❌ 有 `in-progress` 变更时开发新功能
- ❌ 提交有未完成任务的变更
- ❌ 跳过 pre-commit 检查

### 提交前检查清单

```bash
# 1. 检查所有变更状态
openspec list --json

# 2. 检查任务完成度
openspec status --change "<name>" --json | jq '.progress'

# 3. 检查是否有 complete 但未归档的
openspec list --json | jq -r '.changes[] | select(.status=="complete") | .name'

# 4. 代码语法检查
node --check src/game/Game.js

# 5. 确保无 TODO/FIXME
grep -r "TODO\|FIXME" src/
```

### 100% 完成判定标准

| 层面 | 检查项 | 通过标准 |
|------|--------|----------|
| 代码 | 语法正确、无TODO、碰撞箱统一 | `node --check` 通过 |
| Openspec | 所有 artifact done，tasks 100% | `openspec status --json` |
| Git | 无未完成的修改 | `git status` 干净 |
| 归档 | 变更已归档 | `openspec/changes/archive/` |

### 质量工具脚本

```bash
./scripts/quality-gateway.sh check    # 检查所有变更状态
./scripts/quality-gateway.sh blocked # 检查未完成任务
./scripts/quality-gateway.sh ready   # 检查可归档的变更
```

### 功能/Bug修复流程

**功能开发**:
1. `/opsx:propose <change-name>` 创建变更
2. `/opsx:apply` 开始实施
3. 逐个完成任务，标记 `- [x]`
4. 验证完成度: `openspec status --change <name>`
5. `/opsx:archive` 归档
6. `git commit`

**Bug修复**:
1. `openspec new change "fix-xxx-bug"` 创建变更
2. 实现修复
3. 更新 tasks.md 标记完成
4. `openspec archive`
5. `git commit`

---

## 坦克碰撞与AI修复（已完成）

**关键修改**:
- 碰撞箱统一 14×14（居中于 16×16 sprite，每边缩进1px）
- `checkTankCollisions()` 检测 P vs E、E vs E 卡位阻挡
- `getFacingPlayerDirection()` 80%概率朝向玩家
- 移动前检测 `collisionWith` 标记阻止碰撞后移动

**验证方式**: 运行 `npm run dev` 测试碰撞和AI行为
