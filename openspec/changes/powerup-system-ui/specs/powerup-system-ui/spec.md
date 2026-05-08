# Powerup System UI Specification

## ADDED Requirements

### Requirement: 道具容器规格

所有道具 SHALL 使用统一容器渲染。

#### Scenario: 道具容器
- **WHEN** 渲染任意道具时
- **THEN** 使用 40x40px 画布
- **AND** 容器使用 60x60px 背景 rgba(0,0,0,0.5)
- **AND** 边框使用 2px solid #444
- **AND** 圆角使用 8px
- **AND** 添加光泽扫光动画 (left: -100% → 100%, 3s)

### Requirement: Star (星星) 火力增强

Star SHALL 渲染为金色五角星。

#### Scenario: Star 渲染
- **WHEN** 渲染 Star 道具时
- **THEN** 使用 #ffcc00 填充
- **AND** 添加 shadowColor #ffcc00, shadowBlur 8px
- **AND** 绘制5角星：5个顶点交替半径 14px/6px
- **AND** 中心位于 (20, 20)

### Requirement: Bomb (炸弹) 全屏击杀

Bomb SHALL 渲染为黑色球体 + 火焰。

#### Scenario: Bomb 渲染
- **WHEN** 渲染 Bomb 道具时
- **THEN** 主体使用 #333 填充圆形，半径 12px，中心 (20, 22)
- **AND** 引线使用 #ffcc00，矩形 4x8px，位于 (18, 6)-(22, 14)
- **AND** 火花使用 #ff6600，圆形半径 4px，中心 (20, 6)

### Requirement: Clock (时钟) 暂停敌人

Clock SHALL 渲染为白色表盘。

#### Scenario: Clock 渲染
- **WHEN** 渲染 Clock 道具时
- **THEN** 外圈使用 #fff 填充，圆形半径 13px，中心 (20, 20)
- **AND** 内圈使用 #333 填充，圆形半径 10px
- **AND** 时针使用 #fff，2px 线段，从 (20,20) 到 (20, 13)
- **AND** 分针使用 #fff，2px 线段，从 (20,20) 到 (26, 20)
- **AND** 添加 shadowColor #00d4ff, shadowBlur 8px

### Requirement: Helmet (头盔) 无敌防护

Helmet SHALL 渲染为金色弧形护盾。

#### Scenario: Helmet 渲染
- **WHEN** 渲染 Helmet 道具时
- **THEN** 弧形使用 #ffcc00，从 π 到 0，半径 12px，中心 (20, 22)
- **AND** 底部矩形使用 #ffcc00，宽 24px，高 6px，位置 (8, 22)-(32, 28)
- **AND** 添加 shadowColor #ffcc00, shadowBlur 8px

### Requirement: Shovel (铁锹) 基地护盾

Shovel SHALL 渲染为棕色手柄 + 灰色铲头。

#### Scenario: Shovel 渲染
- **WHEN** 渲染 Shovel 道具时
- **THEN** 手柄使用 #8b4513，矩形 6x20px，位置 (17, 8)-(23, 28)
- **AND** 铲头使用 #666，矩形 20x8px，位置 (10, 26)-(30, 34)
- **AND** 添加 shadowColor #8b4513, shadowBlur 4px

### Requirement: Tank (坦克) 额外生命

Tank SHALL 渲染为绿色小型坦克。

#### Scenario: Tank 渲染
- **WHEN** 渲染 Tank 道具时
- **THEN** 车身使用 #32CD32，矩形 16x12px，位置 (12, 16)-(28, 28)
- **AND** 炮管使用 #32CD32，矩形 4x10px，位置 (18, 8)-(22, 18)
- **AND** 履带使用 #228B22，矩形 4x8px，位置 (10, 18)-(14, 26) 和 (26, 18)-(30, 26)
- **AND** 添加 shadowColor #32CD32, shadowBlur 8px