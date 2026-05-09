# Hit Feedback System Specification

## Purpose

定义Battle City 2.0击中反馈系统，统一处理子弹击中敌人和边界的视觉/音效反馈。

---

## ADDED Requirements

### Requirement: 子弹击中敌人反馈

子弹击中敌人 SHALL 立即触发爆炸、屏幕震动和音效。

#### Scenario: 玩家子弹击中敌人
- **WHEN** 玩家子弹进入敌人碰撞箱
- **THEN** 立即创建 hit 类型爆炸
- **AND** 触发轻微屏幕震动 (shakeTimer=4, shakeIntensity=1)
- **AND** 播放击中音效
- **AND** 子弹被移除

#### Scenario: 敌人子弹击中玩家
- **WHEN** 敌人子弹进入玩家碰撞箱
- **THEN** 如果玩家无敌时间>0，子弹被弹开
- **ELSE** 玩家减少生命
- **AND** 触发爆炸效果
- **AND** 播放玩家受击音效

### Requirement: 子弹击中边界反馈

子弹击中地图边界 SHALL 产生"啵"爆炸效果和音效。

#### Scenario: 子弹击中左边界
- **WHEN** 玩家子弹 X < 0
- **THEN** 子弹销毁
- **AND** 在 (0, bulletY) 创建 boundary 类型爆炸
- **AND** 播放边界击中音效

#### Scenario: 子弹击中右边界
- **WHEN** 玩家子弹 X > WIDTH
- **THEN** 子弹销毁
- **AND** 在 (WIDTH, bulletY) 创建 boundary 类型爆炸
- **AND** 播放边界击中音效

#### Scenario: 子弹击中上边界
- **WHEN** 玩家子弹 Y < HUD_HEIGHT
- **THEN** 子弹销毁
- **AND** 在 (bulletX, HUD_HEIGHT) 创建 boundary 类型爆炸

#### Scenario: 子弹击中下边界
- **WHEN** 玩家子弹 Y > HEIGHT
- **THEN** 子弹销毁
- **AND** 在 (bulletX, HEIGHT) 创建 boundary 类型爆炸

### Requirement: 击中音效区分

系统 SHALL 区分不同类型的击中事件并播放对应音效。

#### Scenario: 击中敌人音效
- **WHEN** 子弹击中敌人
- **THEN** 播放短促的"砰"音效
- **AND** 音量适中

#### Scenario: 击中边界音效
- **WHEN** 子弹击中边界
- **THEN** 播放"啵"的弹开音效
- **AND** 音量较轻

#### Scenario: 击中墙壁音效
- **WHEN** 子弹击中砖墙或钢铁
- **THEN** 播放金属撞击音效
