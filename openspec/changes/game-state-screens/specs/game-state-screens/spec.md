# Game State Screens Specification

## ADDED Requirements

### Requirement: Countdown 倒计时画面

倒计时画面 SHALL 在游戏开始前显示，给玩家准备时间。

#### Scenario: Countdown 渲染
- **WHEN** 游戏状态为 ROUND_START 时
- **THEN** 显示居中大号数字（3/2/1）
- **AND** 数字使用 8rem 字体，加粗 900
- **AND** 颜色使用白色 #fff
- **AND** 文字阴影使用 `0 0 40px rgba(255,255,255,0.5), 0 0 80px rgba(255,200,0,0.3)`
- **AND** 动画效果：scale(1) → scale(1.1)，opacity 1 → 0.8 脉冲
- **AND** 背景使用径向渐变 #1a1a25 → #0a0a12
- **AND** 底部显示 "GET READY" 标签，0.8rem，#666，letter-spacing 4px

### Requirement: Pause 暂停画面

暂停画面 SHALL 在玩家按下 P 键时显示。

#### Scenario: Pause 渲染
- **WHEN** 游戏状态为 PAUSED 时
- **THEN** 显示居中 "PAUSE" 文字
- **AND** 文字使用 3rem 字体，加粗 900，letter-spacing 15px
- **AND** 颜色使用白色 #fff
- **AND** 文字阴影使用 `0 0 30px rgba(255,255,255,0.5)`
- **AND** 动画效果：opacity 1 → 0.5 闪烁，1.5s 周期
- **AND** 背景使用径向渐变 rgba(20,20,30,0.95) → rgba(10,10,15,0.98)
- **AND** 底部显示 "PRESS P TO RESUME" 提示，0.7rem，#555

### Requirement: Stage Clear 通关画面

通关画面 SHALL 在玩家清除所有敌人后显示。

#### Scenario: Stage Clear 渲染
- **WHEN** 游戏状态为 STAGE_CLEAR 时
- **AND** 显示居中 "STAGE CLEAR" 文字
- **THEN** 文字使用 2.5rem 字体，加粗 900，letter-spacing 8px
- **AND** 样式使用绿色渐变背景文字：linear-gradient #8f8 → #4a6a4a
- **AND** 发光效果：filter drop-shadow 20px → 40px 脉动
- **AND** 动画效果：发光强度 1.5s 周期变化
- **AND** 背景使用径向渐变 #1a251a → #0a150a
- **AND** Bonus 显示 "+1000" 文字，1.2rem，#ffcc00，letter-spacing 2px

### Requirement: Game Over 游戏结束画面

游戏结束画面 SHALL 在玩家失败时显示。

#### Scenario: Game Over 渲染
- **WHEN** 游戏状态为 GAME_OVER 时
- **THEN** 显示居中 "GAME OVER" 文字
- **AND** 文字使用 3rem 字体，加粗 900，letter-spacing 10px
- **AND** 颜色使用红色 #f66
- **AND** 文字阴影使用 `0 0 30px rgba(255,100,100,0.6), 0 0 60px rgba(255,50,50,0.3)`
- **AND** 动画效果：opacity 闪烁（0%-90% 显示，92%-98% 变暗 0.8）
- **AND** 背景使用径向渐变 #251a1a → #150a0a
- **AND** 底部显示 "PRESS SPACE TO CONTINUE" 提示，0.7rem，#555