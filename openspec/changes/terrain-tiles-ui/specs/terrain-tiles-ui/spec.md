# Terrain Tiles UI Specification

## ADDED Requirements

### Requirement: Brick (砖墙) 渲染

Brick SHALL 渲染为多层砖块纹理。

#### Scenario: Brick 渲染
- **WHEN** 渲染 Brick 地形时
- **THEN** 使用 64x64 画布（4x4 缩放）
- **AND** 底层使用 #5c3a21 填充
- **AND** 砖块使用 30x14px，偏移排列（3行4列）
- **AND** 灰缝使用 #2a1a0f, 2px
- **AND** 每砖块使用线性渐变（上亮下暗）
- **AND** 添加风化效果（随机暗点 20个）

### Requirement: Steel (钢铁墙) 渲染

Steel SHALL 渲染为金属质感板块。

#### Scenario: Steel 渲染
- **WHEN** 渲染 Steel 地形时
- **THEN** 使用 64x64 画布
- **AND** 底层使用 #3a3a3a → #5a5a5a 对角渐变
- **AND** 分4个板块 29x29px，带斜面高光
- **AND** 铆钉使用 #888 圆点（8个，四角+中心）
- **AND** 接缝使用 #222, 2px
- **AND** 防滑纹理使用 #100 半透明方点

### Requirement: Water (水域) 动画

Water SHALL 渲染为动态波浪效果。

#### Scenario: Water 渲染
- **WHEN** 渲染 Water 地形时
- **THEN** 底层使用 #1a5f8a
- **AND** 波浪层1: rgba(30,144,255,0.6) 正弦波形
- **AND** 波浪层2: rgba(0,191,255,0.5) 偏移正弦
- **AND** 高光波纹: #fff, 40% 透明度，4条曲线
- **AND** 动画帧率与游戏同步

### Requirement: Forest (森林) 动画

Forest SHALL 渲染为多层摆动草叶。

#### Scenario: Forest 渲染
- **WHEN** 渲染 Forest 地形时
- **THEN** 底层使用 #0d3d0d
- **AND** 3层草叶使用不同绿色 + 透明度
- **AND** 每层16个草叶，带摆动动画
- **AND** 地面斑点使用 rgba(0,50,0,0.3)

### Requirement: Ice (冰面) 渲染

Ice SHALL 渲染为裂纹冰面效果。

#### Scenario: Ice 渲染
- **WHEN** 渲染 Ice 地形时
- **THEN** 底层使用 #c0e8f8 → #a0d0e0 → #80c0d0 渐变
- **AND** 8条放射状裂纹，白色 50% 透明度
- **AND** 2个椭圆高光斑
- **AND** 闪烁效果：30帧周期内5帧高亮

### Requirement: Base (基地) 渲染

Base SHALL 渲染为金色菱形 + 雄鹰图案。

#### Scenario: Normal Base 渲染
- **WHEN** 渲染普通基地时
- **THEN** 底座使用 #2a2520 → #1a1510 渐变
- **AND** 外框使用 #ffcc00 发光
- **AND** 菱形使用 #ffcc00 → #cc6600 渐变
- **AND** 雄鹰使用 #8B4513 → #2a1a00 渐变
- **AND** 鹰眼使用 #ffff00 高亮
- **AND** 脉冲动画: scale 1 ± 0.15, 0.06 速率

#### Scenario: Steel Base 渲染
- **WHEN** 渲染钢铁基地时
- **THEN** 底座使用 #3a3a40 → #2a2a30 渐变
- **AND** 外框使用 #888 发光
- **AND** 菱形使用 #707070 → #505050 金属渐变
- **AND** 铆钉使用 #888 圆点
- **AND** 焊接线使用 #555 虚线