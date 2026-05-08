# Brick Subblock Destruction - Delta

## MODIFIED Requirements

### Requirement: 砖墙 SHALL 支持逐8×8子块破坏

砖墙由4个8×8子块组成，每发子弹只破坏被击中的子块。

#### Scenario: 普通子弹击中完整砖墙
- **GIVEN** 砖墙瓦片有4个子块
- **WHEN** 普通子弹击中砖墙瓦片
- **THEN** 根据子弹局部坐标破坏对应1个子块
- **AND** 砖墙剩余3个子块保持存在
- **AND** 被击中子块闪烁1帧后消失

#### Scenario: 强化子弹击中砖墙
- **GIVEN** 强化子弹（可穿透）击中完整砖墙
- **WHEN** 子弹击中砖墙瓦片
- **THEN** 破坏被击中子块及1个相邻子块
- **AND** 砖墙剩余2个子块保持存在

#### Scenario: 砖墙4个子块全部破坏
- **GIVEN** 砖墙只剩最后1个子块
- **WHEN** 子弹击中该子块
- **THEN** 该子块消失
- **AND** 瓦片变为空地（T_EMPTY）
- **AND** 产生碎片爆炸效果

## ADDED Requirements

### Requirement: 子弹击中边界 SHALL 触发销毁和特效

#### Scenario: 子弹碰到左边界
- **WHEN** 玩家子弹 x < 0
- **THEN** 子弹立即销毁
- **AND** 在边界位置产生 EXP_BOUNDARY 爆炸
- **AND** 播放边界击中音效

#### Scenario: 子弹碰到右边界
- **WHEN** 玩家子弹 x > WIDTH
- **THEN** 子弹立即销毁
- **AND** 产生爆炸特效
- **AND** 播放音效

#### Scenario: 子弹碰到上边界
- **WHEN** 玩家子弹 y < HUD_HEIGHT
- **THEN** 子弹立即销毁
- **AND** 产生爆炸特效

#### Scenario: 子弹碰到下边界
- **WHEN** 玩家子弹 y > HEIGHT
- **THEN** 子弹立即销毁
- **AND** 产生爆炸特效

### Requirement: 砖墙受击 SHALL 产生闪烁效果

#### Scenario: 砖墙子块被击中闪烁
- **GIVEN** 砖墙子块被子弹击中
- **WHEN** 子弹击中子块后的第1帧
- **THEN** 该子块变为白色（闪烁效果）
- **AND** 第2帧时子块消失
