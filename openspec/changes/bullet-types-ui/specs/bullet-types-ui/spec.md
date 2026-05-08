# Bullet Types UI Specification

## ADDED Requirements

### Requirement: 子弹基础结构

所有子弹 SHALL 使用统一的基础结构绘制。

#### Scenario: 子弹画布
- **WHEN** 渲染任意子弹时
- **THEN** 使用 50x50px 画布
- **AND** 子弹中心位于 (25, 25)
- **AND** 子弹半径为 5px 实心
- **AND** 光晕半径为 12px 径向渐变

### Requirement: 我方子弹

我方子弹 SHALL 使用黄色发光效果。

#### Scenario: 我方子弹渲染
- **WHEN** 渲染我方子弹时
- **THEN** 颜色使用 #ffff00
- **AND** 光晕使用 #ffff00
- **AND** 径向渐变从 (25,25) 半径0 到半径12
- **AND** 添加 shadowColor #ffff00, shadowBlur 10px
- **AND** 高光使用 #fff，2px 圆，位于 (23, 23)

### Requirement: 敌方子弹

敌方子弹 SHALL 使用金黄色发光效果。

#### Scenario: 敌方子弹渲染
- **WHEN** 渲染敌方子弹时
- **THEN** 颜色使用 #ffcc00
- **AND** 光晕使用 #ffcc00
- **AND** 其他结构同我方子弹

### Requirement: 穿透弹

穿透弹 SHALL 使用青色发光效果。

#### Scenario: 穿透弹渲染
- **WHEN** 渲染穿透弹时
- **THEN** 颜色使用 #00ffff
- **AND** 光晕使用 #00ffff
- **AND** 其他结构同我方子弹

### Requirement: 子弹发光效果

子弹 SHALL 具有发光视觉反馈。

#### Scenario: 发光阴影
- **WHEN** 绘制子弹时
- **THEN** 使用 `shadowBlur = 10`
- **AND** 使用 `shadowColor = glow` (与子弹颜色相同)
- **AND** 关闭阴影: `shadowBlur = 0`

#### Scenario: 高光效果
- **WHEN** 绘制子弹时
- **AND** 全局透明度 0.6
- **AND** 白色 2px 圆偏移 (-2, -2)
- **AND** 恢复全局透明度为 1