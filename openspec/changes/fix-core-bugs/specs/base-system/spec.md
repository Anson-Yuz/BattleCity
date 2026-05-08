# Base System Specification

## ADDED Requirements

### Requirement: 基地结构

基地 SHALL 由24×24像素区域组成，包含底座和鹰标两部分。

#### Scenario: 基地构成
- **WHEN** 关卡加载时
- **THEN** 基地位于地图固定位置（如中央下方）
- **AND** 基地尺寸为24×24像素（2×2瓦片）
- **AND** 由底座（砖墙）和鹰标组成

#### Scenario: 基地精灵来源
- **WHEN** 渲染基地时
- **THEN** 底座使用Ground.png中的砖墙sprite
- **AND** 鹰标使用Ground.png中的鹰标sprite

### Requirement: 基地伤害判定

子弹击中基地时 SHALL 产生伤害效果。

#### Scenario: 子弹击中基地底座
- **WHEN** 玩家子弹击中基地底座（砖墙部分）
- **THEN** 底座该位置产生爆炸效果
- **AND** 底座被摧毁（视HP情况）
- **AND** 基地鹰标状态不变

#### Scenario: 子弹击中基地鹰标
- **WHEN** 玩家子弹或敌方子弹击中基地鹰标
- **THEN** 产生特殊爆炸效果
- **AND** 游戏立即进入 GAME_OVER 状态
- **AND** 显示分数和 GAME_OVER 画面

#### Scenario: 敌方子弹击中基地
- **WHEN** 敌方子弹击中基地底座或鹰标
- **THEN** 产生与玩家子弹相同的伤害效果
- **AND** 基地HP归零时游戏结束

### Requirement: 基地位置

基地 SHALL 位于关卡地图的固定位置，与原版Battle City一致。

#### Scenario: 关卡1基地位置
- **WHEN** 关卡1加载时
- **THEN** 基地位于地图中央偏下位置
- **AND** 坐标为 (6, 12) 瓦片位置（像素: 96, 192）

#### Scenario: 基地周围地形
- **WHEN** 关卡设计时
- **THEN** 基地周围至少有1格空白区域
- **AND** 基地上方可能有砖墙保护（根据关卡设计）
