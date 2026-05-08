# AI Behavior - Spawn System Specification

## ADDED Requirements

### Requirement: 敌人生成碰撞预检

敌人生成前必须检测出生点是否有障碍物。

#### Scenario: 出生点检测
- **WHEN** 敌人在出生点准备生成
- **THEN** 系统检测该出生点是否有砖墙
- **IF** 出生点是砖墙
- **THEN** 执行"削墙"：清除该砖墙格子

#### Scenario: 安全出生
- **WHEN** 敌人生成时
- **THEN** 出生点必须为空地或只被砖墙占据
- **AND** 坦克不能卡在砖墙里出生

### Requirement: 出生点固定位置

敌人从地图顶部和底部的固定点出生。

#### Scenario: 出生点布局
- **WHEN** 关卡加载时
- **THEN** 地图有4个固定敌人生成点
- **AND** 顶部2个，底部2个
- **AND** 位置分别在y=0和y=12行
