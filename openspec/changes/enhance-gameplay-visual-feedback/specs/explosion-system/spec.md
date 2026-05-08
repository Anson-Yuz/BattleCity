# Explosion System Specification

## Purpose

定义Battle City 2.0爆炸效果系统，支持多阶段爆炸和屏幕震动反馈。

---

## ADDED Requirements

### Requirement: 多阶段爆炸

爆炸 SHALL 分为4个阶段，总持续40帧(约0.67秒)。

#### Scenario: 爆炸阶段1 (0-9帧)
- **WHEN** 爆炸对象创建
- **THEN** 阶段=1，显示小型白色核心
- **AND** 尺寸为 8×8 像素
- **AND** 颜色为 #FFFFFF

#### Scenario: 爆炸阶段2 (10-19帧)
- **WHEN** 爆炸帧数达到10
- **THEN** 阶段=2，显示中型黄色火焰
- **AND** 尺寸为 12×12 像素
- **AND** 颜色为 #FFFF00

#### Scenario: 爆炸阶段3 (20-29帧)
- **WHEN** 爆炸帧数达到20
- **THEN** 阶段=3，显示大型橙色烟雾
- **AND** 尺寸为 16×16 像素
- **AND** 颜色为 #FF8800

#### Scenario: 爆炸阶段4 (30-39帧)
- **WHEN** 爆炸帧数达到30
- **THEN** 阶段=4，逐渐消散
- **AND** 尺寸从 16×16 缩小到 0
- **AND** 透明度从 1.0 降到 0

### Requirement: 爆炸类型

系统 SHALL 支持3种爆炸类型：normal(普通)、hit(击中)、boundary(边界)。

#### Scenario: 普通爆炸 (normal)
- **WHEN** 坦克被摧毁时
- **THEN** 创建 normal 类型爆炸
- **AND** 尺寸为标准 16×16

#### Scenario: 击中爆炸 (hit)
- **WHEN** 子弹击中敌人时
- **THEN** 创建 hit 类型爆炸
- **AND** 尺寸为小型 8×8
- **AND** 持续20帧(比normal短)

#### Scenario: 边界爆炸 (boundary)
- **WHEN** 子弹击中边界时
- **THEN** 创建 boundary 类型爆炸
- **AND** 显示"啵"效果
- **AND** 持续10帧

### Requirement: 屏幕震动

系统 SHALL 在爆炸时触发屏幕震动效果。

#### Scenario: 坦克爆炸震动
- **WHEN** 坦克被摧毁产生爆炸
- **THEN** shakeTimer = 6
- **AND** shakeIntensity = 2
- **AND** 震动持续6帧

#### Scenario: 击中敌人震动
- **WHEN** 子弹击中敌人产生爆炸
- **THEN** shakeTimer = 4
- **AND** shakeIntensity = 1
- **AND** 震动持续4帧

#### Scenario: 震动偏移计算
- **WHEN** shakeTimer > 0
- **THEN** canvas offsetX = random(-shakeIntensity, shakeIntensity)
- **AND** canvas offsetY = random(-shakeIntensity, shakeIntensity)
- **AND** 每帧shakeTimer递减

### Requirement: 爆炸池化

系统 SHALL 使用爆炸池限制同时爆炸数量。

#### Scenario: 爆炸数量限制
- **WHEN** 爆炸数量超过10个
- **THEN** 移除最早的爆炸
- **AND** 保持最多10个同时爆炸
