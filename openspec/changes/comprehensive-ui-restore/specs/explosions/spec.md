# Explosions Specification

## Purpose

定义爆炸动画和击中特效的视觉规格。

---

## ADDED Requirements

### Requirement: 4阶段爆炸

#### Scenario: Stage 1 小型爆炸
- **WHEN** 爆炸第1阶段时
- **THEN** 使用白色核心 (#FFF)
- **AND** 尺寸较小 (radius: 4-10)
- **AND** 白色径向渐变

#### Scenario: Stage 2 中型爆炸
- **WHEN** 爆炸第2阶段时
- **THEN** 使用黄色 (#FFFF00)
- **AND** 尺寸中等 (radius: 10-22)
- **AND** 黄色渐变

#### Scenario: Stage 3 大型爆炸
- **WHEN** 爆炸第3阶段时
- **THEN** 使用橙色 (#FF6600)
- **AND** 尺寸较大 (radius: 16-31)
- **AND** 橙色渐变烟雾效果

#### Scenario: Stage 4 消散
- **WHEN** 爆炸第4阶段时
- **THEN** 使用暗橙色消散
- **AND** 透明度渐降
- **AND** 尺寸逐渐变小

### Requirement: 金属火花特效

#### Scenario: 金属火花
- **WHEN** 子弹击中金属时
- **THEN** 产生12条火花线
- **AND** 金色到橙色渐变
- **AND** 从中心向外扩散
- **AND** 白色核心闪光

### Requirement: 穿甲裂纹特效

#### Scenario: 穿甲裂纹
- **WHEN** 子弹击中钢铁时
- **THEN** 产生6条放射状裂纹
- **AND** 橙红色
- **AND** 从中心向外延伸

### Requirement: 墙壁碎裂特效

#### Scenario: 墙壁碎裂
- **WHEN** 子弹击中砖墙时
- **AND** 产生6个碎片四散
- **AND** 砖块颜色 (#1806040)
- **AND** 碎片带重力下落

### Requirement: 钢铁弹开特效

#### Scenario: 钢铁弹开
- **WHEN** 子弹击中钢铁反弹时
- **THEN** 产生圆环扩散
- **AND** 灰白色
- **AND** 中心小光点
