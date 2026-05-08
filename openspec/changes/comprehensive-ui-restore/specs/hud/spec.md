# HUD Specification

## Purpose

定义游戏HUD面板的视觉规格。

---

## ADDED Requirements

### Requirement: HUD面板布局

#### Scenario: HUD显示
- **WHEN** 游戏在 PLAYING 状态渲染HUD
- **THEN** 显示 SCORE、HIGH SCORE、LV、LIVES 四个面板
- **AND** 面板背景为半透明黑色，带边框

### Requirement: 数字样式

#### Scenario: 分数显示
- **WHEN** 渲染分数面板时
- **THEN** 使用等宽数字 (tabular-nums)
- **AND** SCORE为金色 (#ffcc00)
- **AND** HIGH为白色
- **AND** LV为绿色 (#8f8)

### Requirement: 生命图标

#### Scenario: 生命显示
- **WHEN** 渲染生命面板时
- **THEN** 使用小坦克图标表示剩余生命
- **AND** 图标颜色为金色/铜色 (#c19a6b)
- **AND** 每个生命一个图标，间距8px

### Requirement: 关卡徽章

#### Scenario: 关卡显示
- **WHEN** 渲染关卡面板时
- **THEN** 显示 STAGE X 格式
- **AND** 绿色渐变背景 + 发光边框
- **AND** 文字为绿色 (#8f8) 带阴影
