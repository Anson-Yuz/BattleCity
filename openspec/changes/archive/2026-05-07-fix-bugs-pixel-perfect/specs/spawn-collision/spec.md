# Spawn Collision Specification

## ADDED Requirements

### Requirement: 敌人生成安全检测

敌人在生成前 SHALL 检测生成点及周围是否有障碍物。

#### Scenario: 生成点检测
- **WHEN** 敌人在出生点准备生成时
- **THEN** 系统调用 `isSpawnPointSafe(sp)` 检测该点
- **AND** 检测该点周围8格是否有障碍物
- **AND** 障碍物包括：钢铁(T_STEEL)、水(T_WATER)、砖墙(T_BRICK且剩余子块≥2)

#### Scenario: 找到安全出生点
- **WHEN** 调用 `findSafeSpawnPoint()`
- **THEN** 按顺序尝试4个出生点
- **AND** 返回第一个安全的出生点及索引
- **IF** 所有出生点都不安全
- **THEN** 返回 null，延迟生成

### Requirement: 生成时清理

敌人生成时 SHALL 清理出生点周围的砖墙障碍物。

#### Scenario: 生成时清理砖墙
- **WHEN** 敌人在出生点成功生成
- **THEN** 检查出生点是否在砖墙上
- **IF** 出生点是砖墙
- **THEN** 清除该砖墙（设置为 T_EMPTY）

### Requirement: 生成预热期

敌人生成后 SHALL 有2帧预热期，期间对子弹免疫。

#### Scenario: 预热期行为
- **WHEN** 敌人在出生点成功生成
- **THEN** 设置 `spawnImmune = 2`
- **AND** 预热期间敌方子弹可正常发射
- **AND** 预热期间敌人对玩家子弹免疫（子弹穿过）
- **AND** 预热结束后敌人正常受到伤害

#### Scenario: 预热期倒计时
- **WHEN** 每帧更新敌人时
- **THEN** 如果 `spawnImmune > 0`，则 `spawnImmune--`
