# Collision System - Delta

## ADDED Requirements

### Requirement: 坦克生成点 SHALL 通过碰撞校验

坦克生成前必须确认出生点为空地，不会在墙体/水域/钢铁中生成。

#### Scenario: 敌人生成点有效校验
- **GIVEN** 敌人在角落出生点生成
- **WHEN** 系统检测到出生点被砖墙/钢铁/水域阻挡
- **THEN** 系统查找最近的有效空地
- **AND** 敌人在有效位置生成

#### Scenario: 玩家重生点有效校验
- **GIVEN** 玩家被击中后在原重生点复活
- **WHEN** 原重生点被墙体阻挡
- **THEN** 系统查找最近的有效空地
- **AND** 玩家在有效位置重生

### Requirement: 有效出生点查找 SHALL 支持多方向扩展

从原始出生点向4个方向扩展搜索最近有效位置。

#### Scenario: 优先朝向玩家方向搜索
- **GIVEN** 敌人在出生点生成，朝向玩家方向为右
- **WHEN** 原始出生点被阻挡
- **THEN** 系统优先向右、上下、左搜索有效位置
- **AND** 找到距离最近的可用位置

## MODIFIED Requirements

### Requirement: 敌人生成 SHALL 使用校验后的位置

#### Scenario: 敌人使用有效出生位置
- **WHEN** 敌人生成时
- **THEN** 使用 `findValidSpawnPoint()` 校验后的位置
- **AND** 确保4个角点无碰撞
