# Base System Specification

## ADDED Requirements

### Requirement: 基地结构（24×24）

基地 SHALL 由3×3瓦片区域组成，鹰标位于中央。

#### Scenario: 基地构成
- **WHEN** 关卡加载时
- **THEN** 基地位于地图固定位置（如第1关的(5,10)-(7,12)区域）
- **AND** 基地尺寸为3×3瓦片（48×48像素）
- **AND** 中央瓦片(6,11)是鹰标（tile type = 6)
- **AND** 周围8格是砖墙底座（tile type = 1）

#### Scenario: 基地地图布局
```
[y=10] [1] [1] [1]
[y=11] [1] [6] [1]  ← 鹰标在中央
[y=12] [1] [1] [1]
```

### Requirement: 基地伤害判定

子弹击中基地时 SHALL 触发正确的伤害和GAME_OVER逻辑。

#### Scenario: 子弹击中基地底座（砖墙）
- **WHEN** 玩家子弹或敌方子弹击中基地的砖墙底座
- **THEN** 砖墙按正常逻辑被破坏（逐子块消失）
- **AND** 子弹被销毁

#### Scenario: 子弹击中基地鹰标
- **WHEN** 玩家子弹或敌方子弹击中基地鹰标（tile type = 6）
- **THEN** 设置 `baseAlive = false`
- **AND** 触发 `addExplosion(x, y, 'base')`
- **AND** 触发 `sound.playBaseExplosion()`
- **AND** 调用 `checkLose()` 检测基地状态
- **AND** 游戏进入 GAME_OVER 状态

#### Scenario: 基地被摧毁后
- **WHEN** 基地鹰标被摧毁
- **THEN** 游戏显示 GAME_OVER 画面
- **AND** 显示最终分数
- **AND** 按回车键返回 TITLE
