# Collision System Specification - Delta

## MODIFIED Requirements

### Requirement: 坦克碰撞 SHALL 允许滑壁效果

坦克碰撞墙壁时被阻挡，但在无碰撞的轴向上保持可移动状态。

#### Scenario: 坦克向上移动时右侧有墙
- **GIVEN** 玩家坦克向上移动，右侧有砖墙
- **WHEN** 坦克向上移动到无法继续（在Y轴碰撞）
- **THEN** 坦克在Y轴被阻止
- **AND** 坦克在X轴保持可移动（可转向左/右）

#### Scenario: 坦克碰撞后可以转向脱离
- **GIVEN** 玩家坦克被砖墙卡住（部分接触）
- **WHEN** 玩家按下与碰撞轴垂直的方向键
- **THEN** 坦克可以向新方向移动脱离墙体

### Requirement: 坦克 SHALL 不会因碰撞而锁死

坦克碰撞后不会丢失移动权限，下一帧可以响应新的方向输入。

#### Scenario: 碰撞后下一帧仍可移动
- **GIVEN** 玩家坦克撞到砖墙
- **WHEN** 玩家继续按住方向键
- **THEN** 坦克保持可移动状态（在无碰撞的方向上）
- **AND** 不会因为碰撞而完全停止响应

#### Scenario: 碰撞后方向键改变方向
- **GIVEN** 玩家坦克向上移动撞墙
- **WHEN** 玩家改按左方向键
- **THEN** 坦克立即向左移动（如果没有碰撞）

## ADDED Requirements

### Requirement: 碰撞检测 SHALL 支持分离轴移动

碰撞检测使用AABB分离轴原理，坦克可以在一个轴被阻止的同时在另一轴移动。

#### Scenario: 分离轴碰撞检测
- **GIVEN** 坦克在X轴方向有移动（dx）和Y轴方向有移动（dy）
- **WHEN** 检测碰撞
- **THEN** 分别检测X轴和Y轴的碰撞可能性
- **AND** 允许在一个轴碰撞时在另一轴移动
