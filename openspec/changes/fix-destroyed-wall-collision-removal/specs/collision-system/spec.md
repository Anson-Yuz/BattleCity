# Collision System - Delta

## MODIFIED Requirements

### Requirement: `collidesMap()` SHALL 正确处理已破坏的砖墙

当砖墙最后一子块被破坏后，该位置应视为空地，不再产生碰撞。

#### Scenario: 已破坏砖墙不阻挡坦克
- **GIVEN** 砖墙瓦片(5,5)的所有4个子块已被破坏
- **WHEN** 坦克调用 `collidesMap()` 检测该位置
- **THEN** 函数返回 `false`（无碰撞）

#### Scenario: 坦克移动经过已破坏砖墙位置
- **GIVEN** 砖墙瓦片(5,5)已完全破坏变为空地
- **WHEN** 坦克向该方向移动
- **THEN** 坦克可以正常通过该位置

### Requirement: 子弹击中已破坏砖墙位置 SHALL 穿透

当子弹飞行经过已完全破坏的砖墙位置时，应穿透而非被阻挡。

#### Scenario: 子弹穿透已破坏砖墙
- **GIVEN** 砖墙瓦片(5,5)已完全破坏，地图数据为 `T_EMPTY`
- **WHEN** 子弹飞行经过该位置
- **THEN** 子弹继续飞行，不被阻挡

#### Scenario: 子弹碰撞检测时空地处理
- **WHEN** 子弹碰撞检测发现 `map[ty][tx] === T_BRICK` 但 `brickStates` 中不存在
- **THEN** 视为空地穿透，不消耗子弹

## ADDED Requirements

### Requirement: 出生点校验 SHALL 检查 `brickStates`

敌我坦克出生点检测时，必须同时检查 `map` 和 `brickStates`。

#### Scenario: 部分破坏的砖墙覆盖出生点
- **GIVEN** 出生点(0,0)被砖墙覆盖，其中只有2个子块
- **WHEN** 敌人在该位置出生
- **THEN** 系统检测到砖墙存在，查找附近有效位置

#### Scenario: 出生点为已破坏砖墙位置
- **GIVEN** 出生点(1,1)曾是砖墙但已被完全破坏
- **WHEN** 玩家在该位置重生
- **THEN** 系统检测到 `map` 中为 `T_EMPTY`，允许重生
