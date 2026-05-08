# Renderer Spec - Tank Colors Update

## ADDED Requirements

### Requirement: 敌方坦克配色（统一复古灰）

敌方坦克 SHALL 使用统一复古灰色系。

#### Scenario: 敌方坦克颜色
- **WHEN** 渲染敌方坦克时
- **THEN** 正常状态使用 #888888
- **AND** 变体状态使用 #666666
- **AND** 不再使用多彩颜色区分类型

### Requirement: 我方坦克配色（沙漠沙色）

我方坦克 SHALL 使用沙漠沙色系。

#### Scenario: 我方坦克颜色
- **WHEN** 渲染我方坦克时
- **THEN** 正常状态使用 #c19a6b
- **AND** 金色状态使用 #daa520
- **AND** 深色状态使用 #8b7355

### Requirement: 颜色常量导出

游戏 SHALL 导出统一颜色常量供渲染使用。

#### Scenario: 颜色常量
- **WHEN** 导入颜色模块时
- **THEN** 导出 ENEMY_COLORS 对象 { NORMAL: '#888888', VARIANT: '#666666' }
- **AND** 导出 PLAYER_COLORS 对象 { NORMAL: '#c19a6b', GOLD: '#daa520', DARK: '#8b7355' }