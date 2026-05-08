# Bullets Specification

## Purpose

定义子弹类型的视觉规格。

---

## ADDED Requirements

### Requirement: 我方子弹

#### Scenario: 玩家子弹渲染
- **WHEN** 渲染玩家子弹时
- **THEN** 使用黄色 (#ffff00)
- **AND** 径向渐变发光效果
- **AND** shadowBlur: 10
- **AND** 高光点 (白色，半透明)

### Requirement: 敌方子弹

#### Scenario: 敌人子弹渲染
- **WHEN** 渲染敌方子弹时
- **THEN** 使用橙黄色 (#ffcc00)
- **AND** 径向渐变发光效果
- **AND** shadowBlur: 8
- **AND** 高光点

### Requirement: 穿透弹

#### Scenario: 穿透子弹渲染
- **WHEN** 渲染穿透子弹时
- **THEN** 使用青色 (#00ffff)
- **AND** 额外的圆环光环效果
- **AND** 更强的发光效果

### Requirement: 子弹大小

#### Scenario: 子弹尺寸
- **WHEN** 渲染子弹时
- **THEN** 显示尺寸为 10x10（含发光）
- **AND** 核心尺寸为 5px 直径
