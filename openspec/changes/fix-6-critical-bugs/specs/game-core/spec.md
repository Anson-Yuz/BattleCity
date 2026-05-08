# Game Core - Delta Specification

## MODIFIED Requirements

### Requirement: HUD布局（高度16px）

HUD SHALL 占用顶部16px（两行），地图从Y=16开始。

#### Scenario: HUD两行布局
- **WHEN** 游戏渲染HUD时
- **THEN** 第1行 Y=0-7: "SCORE 0  HI 2000  ROUND 1"
- **AND** 第2行 Y=8-15: "TANKS ■■■" (生命图标)
- **AND** 地图从 Y=16 开始

---

### Requirement: 砖墙逐子块破坏

砖墙由4个8×8子块组成，被击中时逐块闪烁消失。

#### Scenario: 普通子弹击中砖墙
- **WHEN** 子弹击中砖墙
- **THEN** 被击中的8×8子块闪烁1帧（白色）
- **AND** 1帧后该子块永久消失
- **AND** 子弹被销毁

#### Scenario: 强化子弹击中砖墙
- **WHEN** 2-3星强化子弹击中砖墙
- **THEN** 被击中子块 + 1个相邻子块同时闪烁
- **AND** 1帧后两个子块消失
- **AND** 子弹被销毁

---

### Requirement: 坦克AABB碰撞

坦克之间必须严格AABB不可重叠。

#### Scenario: 两辆坦克相遇
- **WHEN** 两辆坦克移动到重叠位置
- **THEN** 使用AABB碰撞检测
- **AND** 计算重叠区域
- **AND** 按较小重叠方向分离两坦克
- **AND** 两坦克都不能进入对方空间

#### Scenario: 子弹互抵
- **WHEN** 玩家子弹与敌方子弹相遇
- **THEN** 两颗子弹同时销毁（消失）
- **AND** 产生小型爆炸效果

---

### Requirement: 基地24×24结构

基地由3×3瓦片组成，鹰标在中央。

#### Scenario: 基地构成
- **WHEN** 关卡加载时
- **THEN** 基地位于3×3区域，鹰标在中央(6,11)
- **AND** 中央是鹰标(tile=6)
- **AND** 周围8格是砖墙底座(tile=1)

#### Scenario: 基地被击中
- **WHEN** 任何子弹击中基地鹰标
- **THEN** baseAlive = false
- **AND** 触发基地爆炸效果
- **AND** 游戏进入GAME_OVER状态
