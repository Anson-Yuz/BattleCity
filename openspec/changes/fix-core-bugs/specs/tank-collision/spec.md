# Tank Collision Specification

## ADDED Requirements

### Requirement: 坦克间碰撞检测

坦克之间 SHALL 使用AABB碰撞检测防止重叠穿透。

#### Scenario: 两辆坦克正面相遇
- **WHEN** 玩家坦克和敌方坦克移动到相同位置
- **THEN** 两坦克发生碰撞
- **AND** 两坦克都不能进入对方占据的空间
- **AND** 两坦克分离，各自保持在碰撞前位置

#### Scenario: 两辆坦克侧面相遇
- **WHEN** 两辆坦克从侧面接近
- **THEN** 使用AABB分离轴定理计算碰撞
- **AND** 推进方向上的坦克优先移动
- **AND** 另一辆坦克被阻挡

#### Scenario: 两辆敌方坦克相遇
- **WHEN** 两辆敌方坦克移动到相同位置
- **THEN** 两坦克分离
- **AND** 不允许重叠

### Requirement: 碰撞分离逻辑

坦克碰撞后 SHALL 正确分离并恢复移动能力。

#### Scenario: 碰撞后分离
- **WHEN** 两坦克发生碰撞后
- **THEN** 两坦克分离到碰撞前的位置
- **AND** 玩家可继续操控坦克移动
- **AND** 敌方AI重新计算路径
