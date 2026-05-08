# Tank Collision Specification

## ADDED Requirements

### Requirement: 坦克间AABB碰撞检测

坦克之间 SHALL 使用AABB碰撞检测防止重叠穿透。

#### Scenario: 两辆坦克正面或侧面相遇
- **WHEN** 玩家坦克和敌方坦克、或两辆敌方坦克移动到重叠位置
- **THEN** 调用 `checkTankCollisions()` 进行AABB碰撞检测
- **AND** 14×14碰撞箱（居中于16×16 sprite）
- **AND** 两坦克都不能进入对方占据的空间

#### Scenario: 碰撞分离
- **WHEN** 两辆坦克发生AABB碰撞重叠
- **THEN** 计算重叠区域（X和Y方向）
- **AND** 按较小重叠方向分离两坦克
- **AND** 两坦克分离到碰撞前的位置
- **AND** 玩家可继续操控坦克移动
- **AND** 敌方AI重新计算路径

### Requirement: 坦克与子弹碰撞

坦克被子弹击中时 SHALL 正确处理伤害。

#### Scenario: 玩家子弹击中敌人
- **WHEN** 玩家子弹的4×4碰撞箱与敌人14×14碰撞箱重叠
- **AND** 敌人 `spawnImmune <= 0`（不在预热期）
- **THEN** 敌人 HP 减1
- **IF** HP ≤ 0
- **THEN** 敌人标记为死亡（`alive = false`）
- **AND** 子弹被销毁

#### Scenario: 敌方子弹击中玩家
- **WHEN** 敌方子弹的4×4碰撞箱与玩家14×14碰撞箱重叠
- **AND** 玩家未激活头盔无敌
- **THEN** 调用 `playerHit()` 处理玩家受伤
- **AND** 子弹被销毁
