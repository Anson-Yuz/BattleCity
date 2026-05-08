# Battle City 验收标准规格

## ADDED Requirements

### Requirement: 功能检查点

实现 SHALL 通过以下63个功能检查点。

#### Scenario: 画布初始化检查
- **WHEN** 游戏启动
- **THEN** 画布分辨率为256x240
- **AND** 画布内容正确渲染

#### Scenario: 坦克移动检查
- **WHEN** 按下方向键或WASD
- **THEN** 坦克向对应方向移动
- **AND** 移动速度为2px/帧

#### Scenario: 子弹发射检查
- **WHEN** 按下空格键
- **THEN** 子弹从坦克前方生成
- **AND** 子弹以5px/帧速度移动

#### Scenario: 砖墙破坏检查
- **WHEN** 子弹击中砖墙
- **THEN** 砖墙被摧毁
- **AND** 子弹被销毁

#### Scenario: 钢铁墙不可破坏检查
- **WHEN** 子弹击中钢铁墙
- **THEN** 钢铁墙不受影响
- **AND** 子弹被销毁

#### Scenario: 敌方坦克生成检查
- **WHEN** 关卡开始
- **THEN** 正确生成指定数量敌人
- **AND** 敌人类型符合概率分布

#### Scenario: 道具生成检查
- **WHEN** 敌人被消灭
- **THEN** 有5%概率掉落道具
- **AND** 道具类型随机

#### Scenario: 游戏结束检查
- **WHEN** 玩家生命归零
- **THEN** 显示GAME_OVER画面
- **AND** 显示最终分数

### Requirement: UI验证项

实现 SHALL 满足57个UI验证项。

#### Scenario: 标题画面UI
- **WHEN** 游戏启动
- **THEN** 显示标题"BATTLE CITY"
- **AND** 显示"PRESS ENTER TO START"

#### Scenario: HUD信息显示
- **WHEN** 在PLAYING状态
- **THEN** HUD正确显示敌人数量
- **AND** HUD正确显示生命数量
- **AND** HUD正确显示关卡数

#### Scenario: 暂停UI
- **WHEN** 按下P键暂停
- **THEN** 显示"PAUSED"文字
- **AND** 游戏画面停止更新
