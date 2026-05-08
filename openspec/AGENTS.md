# AGENTS.md

本文件为 AI 助手指引，用于规范 AI 在本项目中的行为和输出格式。

## 项目背景

Battle City (1985) AI 复刻项目，使用 JavaScript + HTML5 Canvas 精确复刻经典游戏。

## AI 协作原则

1. **规格驱动开发**: 所有功能实现前必须先有 `spec.md` 规格文档
2. **先 Demo 后实现**: 先用 Canvas 绘制静态 Demo 确认视觉效果，再按规格实现逻辑
3. **中文交流**: 所有解释、注释、文档必须使用中文
4. **代码可读性**: 代码注释应解释 WHY 而非 WHAT

## AI 使用记录要求

在 `project.md` 中记录：
- 使用的 AI 工具及版本
- 关键提示词示例（至少 3 个）
- AI 提供主要帮助的环节
- AI 输出偏差及修正过程（如有）

## 代码规范

- 变量命名：使用有意义的英文命名，保留原始技术术语
- 游戏常量：使用全大写 + 下划线（如 `GRID_W`, `TILE_SIZE`）
- 类方法：使用 PascalCase
- 内部方法：使用 camelCase

## OpenSpec 工作流

1. 创建/更新 `specs/<capability>/spec.md`
2. AI 按规格实现代码
3. 验证实现符合规格
4. 更新 `changes/` 归档记录
