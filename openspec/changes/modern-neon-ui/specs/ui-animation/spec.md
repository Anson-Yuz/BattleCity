# UI Animation - UI 动画系统规格

## ADDED Requirements

### Requirement: 动画系统基础

系统 SHALL 提供帧驱动的 UI 动画系统。

#### Scenario: 帧计数器
- **WHEN** 游戏主循环运行
- **THEN** `this.frame` 每帧递增
- **AND** 用于所有动画的时间基准

#### Scenario: 动画周期计算
- **WHEN** 需要周期性动画
- **THEN** 使用 `Math.floor(this.frame / period) % 2` 判断当前状态
- **AND** period 参数决定动画周期帧数

### Requirement: 闪烁动画

系统 SHALL 提供闪烁动画效果。

#### Scenario: 标准闪烁（30帧周期）
- **WHEN** 调用 `isBlinkFrame(30)`
- **THEN** 返回帧计数器的奇偶状态
- **AND** 用于 PRESS ENTER 等提示文字

#### Scenario: 快速闪烁（10帧周期）
- **WHEN** 调用 `isBlinkFrame(10)`
- **THEN** 闪烁频率为标准的三倍
- **AND** 用于警告或重要提示

### Requirement: 呼吸灯动画

系统 SHALL 提供呼吸灯效果。

#### Scenario: 正弦波呼吸灯
- **WHEN** 调用 `getBreathIntensity()`
- **THEN** 返回 0.5 到 1.0 之间的正弦波值
- **AND** 用于霓虹边框亮度和文字发光强度

### Requirement: 震动效果

系统 SHALL 提供文字/元素震动效果。

#### Scenario: 文字抖动
- **WHEN** 调用 `getShakeOffset()`
- **THEN** 返回 x/y 方向的随机偏移（-1, 0, 或 1）
- **AND** 用于 GAME OVER 等文字的紧张感

#### Scenario: 持续震动（移动中坦克）
- **WHEN** 坦克正在移动
- **THEN** 每 4 帧切换震动方向
- **AND** 用于移动时的像素抖动效果

### Requirement: 动画状态机

系统 SHALL 管理 UI 状态对应的动画行为。

#### Scenario: 标题画面动画循环
- **WHEN** 游戏状态为 TITLE
- **THEN** 坦克图标 + 扫描线 + 文字闪烁同时运行
- **AND** 所有动画基于 `this.frame` 同步

#### Scenario: 暂停状态动画
- **WHEN** 游戏状态为 PAUSED
- **THEN** 呼吸灯边框以 0.5 秒周期变化
- **AND** PAUSED 文字脉冲发光