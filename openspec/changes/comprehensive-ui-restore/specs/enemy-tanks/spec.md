# Enemy Tanks Specification

## Purpose

定义5种敌方坦克的视觉规格。

---

## ADDED Requirements

### Requirement: 敌方坦克通用样式

#### Scenario: 坦克结构
- **WHEN** 渲染敌方坦克时
- **THEN** 使用16x16像素显示
- **AND** 履带 + 车身 + 炮塔结构
- **AND** 履带使用深色调
- **AND** 车身使用对应类型颜色

### Requirement: LIGHT 轻型坦克

#### Scenario: Light坦克渲染
- **WHEN** 渲染 E_LIGHT 类型坦克时
- **THEN** 颜色为灰色 (#808080)
- **AND** HP: 1
- **AND** 速度: 1.0

### Requirement: SPEED 速度型坦克

#### Scenario: Speed坦克渲染
- **WHEN** 渲染 E_SPEED 类型坦克时
- **THEN** 颜色为蓝色 (#00BFFF)
- **AND** HP: 1
- **AND** 速度: 2.0

### Requirement: MEDIUM 中型坦克

#### Scenario: Medium坦克渲染
- **WHEN** 渲染 E_MEDIUM 类型坦克时
- **THEN** 颜色为绿色 (#32CD32)
- **AND** HP: 2
- **AND** 速度: 1.0
- **AND** 快速射击

### Requirement: HEAVY 重型坦克

#### Scenario: Heavy坦克渲染
- **WHEN** 渲染 E_HEAVY 类型坦克时
- **THEN** 颜色为深蓝色 (#4169E1)
- **AND** HP: 4
- **AND** 速度: 1.0

### Requirement: RED 红色坦克

#### Scenario: Red坦克渲染
- **WHEN** 渲染 E_RED 类型坦克时
- **THEN** 颜色为红色 (#FF4444)
- **AND** HP: 1
- **AND** 速度: 1.5
- **AND** 必定掉落道具
