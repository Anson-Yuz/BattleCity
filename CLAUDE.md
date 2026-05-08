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
