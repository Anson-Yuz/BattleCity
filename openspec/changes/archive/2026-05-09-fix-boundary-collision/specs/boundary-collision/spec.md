# Boundary Collision - 边界碰撞系统

## Purpose

统一四边边界的碰撞检测逻辑，确保子弹击中边界时的命中特效在玩家可见范围内触发。

## Requirements

### Requirement: 边界碰撞 SHALL 在地图实际边缘触发

子弹边界碰撞检测使用地图实际尺寸（208×208）作为触发条件，而非画布尺寸（256×240）。

#### Scenario: 玩家子弹击中右边界
- **GIVEN** 玩家子弹向右飞行
- **WHEN** 子弹 hitX >= 210 (即 rightEdge >= 210)
- **THEN** 触发爆炸特效、命中特效(boundary)、音效，子弹销毁

#### Scenario: 玩家子弹击中下边界
- **GIVEN** 玩家子弹向下飞行
- **WHEN** 子弹 hitY >= 210 (即 bottomEdge >= 210)
- **THEN** 触发爆炸特效、命中特效(boundary)、音效，子弹销毁

#### Scenario: 玩家子弹击中上边界
- **GIVEN** 玩家子弹向上飞行
- **WHEN** 子弹 hitY <= 1 (即 topEdge < 2)
- **THEN** 触发爆炸特效、命中特效(boundary)、音效，子弹销毁

#### Scenario: 玩家子弹击中左边界
- **GIVEN** 玩家子弹向左飞行
- **WHEN** 子弹 hitX <= 1 (即 leftEdge < 2)
- **THEN** 触发爆炸特效、命中特效(boundary)、音效，子弹销毁

### Requirement: 坦克击中 SHALL 使用正确的特效类型

玩家子弹击中敌人坦克但未击毁时，应使用 'tank_hit' 而非 'boundary' 类型。

#### Scenario: 子弹击中敌人坦克但未击毁
- **GIVEN** 敌人坦克 hp > 1
- **WHEN** 玩家子弹击中敌人坦克
- **THEN** 触发 'tank_hit' 类型命中特效（非 'boundary'）