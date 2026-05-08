# Powerups Specification

## Purpose

定义6种道具的视觉规格。

---

## ADDED Requirements

### Requirement: 道具通用样式

#### Scenario: 道具图标
- **WHEN** 渲染道具图标时
- **THEN** 60x60 黑色背景容器
- **AND** 2px灰色边框
- **AND** 圆角8px
- **AND** 内部图标居中

### Requirement: STAR 星星（火力增强）

#### Scenario: 星星绘制
- **WHEN** 绘制 STAR 道具时
- **THEN** 使用黄色 (#ffcc00)
- **AND** 带发光效果 (shadowBlur: 8)
- **AND** 五角星形状

### Requirement: BOMB 炸弹（全屏击杀）

#### Scenario: 炸弹绘制
- **WHEN** 绘制 BOMB 道具时
- **THEN** 深色球体 (#333)
- **AND** 顶部黄色条/引线
- **AND** 顶部橙色火花

### Requirement: CLOCK 时钟（暂停敌人）

#### Scenario: 时钟绘制
- **WHEN** 绘制 CLOCK 道具时
- **THEN** 白色圆形表盘
- **AND** 深色内部圆
- **AND** 白色时针和分针
- **AND** 蓝色发光效果

### Requirement: HELMET 头盔（无敌防护）

#### Scenario: 头盔绘制
- **WHEN** 绘制 HELMET 道具时
- **AND** 黄色 (#ffcc00) 半圆形状
- **AND** 底部矩形底座
- **AND** 发光效果

### Requirement: SHOVEL 铁锹（基地护盾）

#### Scenario: 铁锹绘制
- **WHEN** 绘制 SHOVEL 道具时
- **THEN** 棕色 (#8b4513) 锹柄
- **AND** 灰色 (#666) 锹头
- **AND** 阴影效果

### Requirement: TANK 坦克（额外生命）

#### Scenario: 坦克绘制
- **WHEN** 绘制 TANK 道具时
- **THEN** 绿色车身 (#32CD32)
- **AND** 深绿履带 (#228B22)
- **AND** 发光效果
