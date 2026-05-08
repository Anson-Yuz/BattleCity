# Game States Specification

## Purpose

定义游戏状态画面的视觉规格。

---

## ADDED Requirements

### Requirement: Countdown 倒计时

#### Scenario: GET READY 显示
- **WHEN** 游戏进入 ROUND_START 状态
- **THEN** 显示大号数字 (8rem)
- **AND** 数字有白色外发光 + 橙色光晕
- **AND** 数字有缩放动画 (1.0 → 1.1 → 1.0)
- **AND** 下方显示 "GET READY" 文字

### Requirement: Pause 暂停

#### Scenario: 暂停画面
- **WHEN** 游戏在 PLAYING 状态按下 P 键
- **THEN** 显示 "PAUSE" 文字
- **AND** 文字有白色外发光
- **AND** 文字以1.5秒周期闪烁
- **AND** 下方显示 "PRESS P TO RESUME"

### Requirement: Stage Clear 关卡完成

#### Scenario: 通关画面
- **WHEN** 游戏进入 STAGE_CLEAR 状态
- **THEN** 显示 "STAGE CLEAR" 文字
- **AND** 文字为绿色渐变 (#8f8 → #4a6a4a)
- **AND** 文字有发光动画
- **AND** 下方显示 BONUS 分数

### Requirement: Game Over 游戏结束

#### Scenario: 结束画面
- **WHEN** 游戏进入 GAME_OVER 状态
- **THEN** 显示 "GAME OVER" 文字
- **AND** 文字为红色 (#f66)
- **AND** 文字有红色外发光
- **AND** 文字有闪烁效果 (0.5秒周期)
- **AND** 下方显示继续提示
