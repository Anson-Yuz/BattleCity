# Tank Unified Design Specification

## ADDED Requirements

### Requirement: 统一坦克绘制函数

游戏 SHALL 使用统一的 `drawTank()` 函数绘制所有坦克。

#### Scenario: 绘制基础结构
- **WHEN** 调用 `drawTank(ctx, cx, cy, color, dir, frame, scale)` 时
- **THEN** 使用 `ctx.rotate(dir * Math.PI / 2)` 旋转方向
- **AND** dir=0 为右，dir=1 为上，dir=2 为左，dir=3 为下
- **AND** `trackOffset = (frame % 4) * 2` 用于履带动画

### Requirement: 敌方坦克配色（复古灰）

敌方坦克 SHALL 使用复古灰色系。

#### Scenario: 敌方坦克颜色
- **WHEN** 渲染敌方坦克时
- **THEN** Light: #888888
- **AND** Speed: #666666
- **AND** Medium: #888888 (变体 #666666)
- **AND** Heavy: #666666 (变体 #444444)
- **AND** Red: #888888

### Requirement: 我方坦克配色（沙漠沙色）

我方坦克 SHALL 使用沙漠沙色系。

#### Scenario: 我方坦克颜色
- **WHEN** 渲染我方坦克时
- **THEN** 正常状态: #c19a6b
- **AND** 金色状态: #daa520
- **AND** 深色状态: #8b7355

### Requirement: 履带结构

所有坦克 SHALL 使用相同的履带结构。

#### Scenario: 履带绘制
- **WHEN** 绘制履带时
- **THEN** 左侧履带: `fillRect(-14, -12, 5, 24)`
- **AND** 右侧履带: `fillRect(9, -12, 5, 24)`
- **AND** 履带颜色: `shadeColor(color, -30)`
- **AND** 履带细节点: 5个 `(frame % 4) * 2` 偏移

### Requirement: 车身结构

所有坦克 SHALL 使用相同的车身结构。

#### Scenario: 车身绘制
- **WHEN** 绘制车身时
- **THEN** 车身主体: `fillRect(-9, -9, 18, 18)`
- **AND** 车身顶部阴影: `fillRect(-9, -9, 18, 3)`
- **AND** 车身底部阴影: `fillRect(-9, 6, 18, 3)`
- **AND** 车身高光: `fillRect(-7, -7, 14, 2)`

### Requirement: 炮塔结构

所有坦克 SHALL 使用相同的炮塔结构。

#### Scenario: 炮塔绘制
- **WHEN** 绘制炮塔时
- **THEN** 炮塔底座: `fillRect(-6, -6, 12, 12)`
- **AND** 炮管: `fillRect(-2, -16, 4, 12)`
- **AND** 炮管高光: `fillRect(-2, -16, 4, 2)`
- **AND** 炮塔舱口: `fillRect(-3, -3, 6, 6)`

### Requirement: 击中效果

子弹击中坦克时 SHALL 显示视觉反馈。

#### Scenario: 金属火花效果
- **WHEN** 子弹击中金属时
- **THEN** 显示12条放射状火花
- **AND** 颜色: `rgba(255, 150-250, 0, alpha)`
- **AND** 中心闪光: 8px 白色圆

#### Scenario: 穿甲裂纹效果
- **WHEN** 子弹穿透装甲时
- **THEN** 显示6条辐射裂纹
- **AND** 中心撞击点: 6px 橙色圆

#### Scenario: 击毁爆炸效果
- **WHEN** 坦克被击毁时
- **THEN** 火球半径: progress * 35
- **AND** 8个碎片飞散
- **AND** 径向渐变: 白→橙→红

### Requirement: 爆炸效果

坦克爆炸时 SHALL 显示4阶段渐进式爆炸。

#### Scenario: 经典爆炸
- **WHEN** 经典爆炸效果时
- **THEN** 黄色方块: `fillRect(40-size/2, 40-size/2, size, size)`
- **AND** 橙色边框: `strokeRect(40-size/2-3, 40-size/2-3, size+6, size+6)`
- **AND** 8个碎片飞散

#### Scenario: 重磅爆破
- **WHEN** 重磅爆破效果时
- **THEN** 3层同心圆: 半径 1x/1.4x/1.8x
- **AND** 径向渐变火球

#### Scenario: 闪光冲击
- **WHEN** 闪光冲击效果时
- **THEN** 白色中心: 半径 * 0.5
- **AND** 8条放射线

#### Scenario: 烟雾弥漫
- **WHEN** 烟雾效果时
- **THEN** 5层烟雾球: 15-40px 渐变
- **AND** 向上飘散 + 随机摆动