# AGENTS.md - AI协作指令

## 概述

本文档定义与AI助手（Claude Code）协作开发Battle City 2.0的指令规范。

## 协作原则

1. **规格优先**：所有开发前先查阅OpenSpec文档
2. **文档同步**：代码变更后同步更新规格文档
3. **原子提交**：每个功能完成单独提交
4. **验证驱动**：实现后立即对照规格验证

## AI工具使用

### 主要工具

| 工具 | 用途 |
|------|------|
| Claude Code | 代码生成、审查、调试 |
| OpenSpec | 规格文档管理 |
| Playwright | 自动化测试 |
| Git | 版本控制 |

### 关键命令

```bash
# 创建新变更
openspec new change "<change-name>"

# 查看变更状态
openspec status --change "<change-name>"

# 实现变更
/opsx:apply <change-name>

# 归档变更
openspec archive change "<change-name>"
```

## 开发流程

### 1. 规格驱动
```
需求 → OpenSpec proposal → design → specs → tasks → implement → verify
```

### 2. Bug修复流程
```
发现问题 → 创建change → 编写specs → 实现 → 测试 → 归档
```

### 3. 代码审查
- AI生成代码后，人类需验证关键逻辑
- 碰撞检测、伤害计算等核心逻辑需对照规格验证

## 提示词示例

### 规格验证
```
分析Game.js中现有的碰撞逻辑，对照openspec/specs/game-core/spec.md检查是否一致
```

### 代码修复
```
敌人射击音效应该用playEnemyShoot()而不是playShoot()
```

### 功能实现
```
砖墙破坏系统：逐8x8子块消失，闪烁1帧再消失
```

## 存档位置

- 项目记忆：`.claude/projects/`
- 变更记录：`openspec/changes/`
- 测试结果：`test-results/`