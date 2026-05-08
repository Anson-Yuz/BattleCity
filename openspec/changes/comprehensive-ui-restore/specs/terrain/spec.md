# Terrain Specification

## Purpose

定义6种地形元素的视觉规格。

---

## ADDED Requirements

### Requirement: BRICK 砖墙

#### Scenario: 砖墙渲染
- **WHEN** 渲染 T_BRICK 瓦片时
- **THEN** 使用4行4列砖块布局（每砖8x8像素模拟）
- **AND** 砖块颜色使用渐变 (上浅下深)
- **AND** 砖缝使用深棕色 (#2a1a0f)
- **AND** 每个砖块有高光边和阴影边

### Requirement: STEEL 钢铁墙

#### Scenario: 钢铁墙渲染
- **WHEN** 渲染 T_STEEL 瓦片时
- **THEN** 4个钢铁板块布局
- **AND** 金属渐变底色 (#3a3a3a → #5a5a5a)
- **AND** 每个板块有铆钉装饰（四角）
- **AND** 接缝使用深色 (#222)
- **AND** 防滑纹理点阵

### Requirement: WATER 水域

#### Scenario: 水域渲染
- **WHEN** 渲染 T_WATER 瓦片时
- **THEN** 深蓝色底层 (#1a5f8a)
- **AND** 两层波浪叠加（半透明蓝色）
- **AND** 波浪使用 sin 函数动画
- **AND** 高光波纹线

### Requirement: FOREST 森林

#### Scenario: 森林渲染
- **WHEN** 渲染 T_FOREST 瓦片时
- **THEN** 深绿色底层 (#0d3d0d)
- **AND** 3层草叶叠加（不同透明度）
- **AND** 草叶有摇曳动画 (sway)
- **AND** 地面斑点装饰

### Requirement: ICE 冰面

#### Scenario: 冰面渲染
- **WHEN** 渲染 T_ICE 瓦片时
- **THEN** 冰蓝色渐变背景
- **AND** 放射状裂纹（8条）
- **AND** 裂纹分支
- **AND** 高光椭圆装饰
- **AND** 随机闪烁效果

### Requirement: BASE 基地

#### Scenario: 普通基地渲染
- **WHEN** 渲染 T_BASE 且 baseSteel === false 时
- **THEN** 金色渐变底座
- **AND** 外发光边框 (#ffcc00)
- **AND** 雄鹰图案（菱形身体 + 展翅）
- **AND** 鹰眼发光
- **AND** 胸前徽章

#### Scenario: 钢铁基地渲染
- **WHEN** 渲染 T_BASE 且 baseSteel === true 时
- **THEN** 金属银灰底座
- **AND** 灰色发光边框
- **AND** 金属菱形图案
- **AND** 四角铆钉
- **AND** 焊接线装饰
