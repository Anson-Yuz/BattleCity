# HUD Tactical Panel Specification

## ADDED Requirements

### Requirement: HUD 四面板布局

游戏 HUD SHALL 使用四个独立面板水平排列显示游戏信息。

#### Scenario: 面板布局结构
- **WHEN** 游戏渲染 HUD 时
- **THEN** 四个面板从左到右排列：SCORE | HIGH | LV | LIVES
- **AND** 面板之间保持 30px 间距

### Requirement: 面板样式

每个 HUD 面板 SHALL 使用战术风格样式。

#### Scenario: 面板视觉规格
- **WHEN** 渲染面板时
- **THEN** 背景使用 `rgba(0,0,0,0.4)` 半透明黑色
- **AND** 边框使用 2px solid #333
- **AND** 圆角使用 4px
- **AND** 内边距使用 15px 20px
- **AND** 最小宽度 120px

### Requirement: SCORE 面板

SCORE 面板 SHALL 显示当前分数。

#### Scenario: 分数显示
- **WHEN** 渲染分数时
- **THEN** 标签显示 "SCORE"
- **AND** 数字颜色为 #ffcc00 (金色)
- **AND** 字体大小 1.5rem
- **AND** 字体加粗 900
- **AND** 使用 tabular-nums 等宽数字

### Requirement: HIGH 面板

HIGH 面板 SHALL 显示最高分。

#### Scenario: 最高分显示
- **WHEN** 渲染最高分时
- **THEN** 标签显示 "HIGH"
- **AND** 数字颜色为 #fff (白色)
- **AND** 字体大小 1.5rem
- **AND** 字体加粗 900

### Requirement: LV 面板

LV 面板 SHALL 使用军旅风格徽章显示关卡。

#### Scenario: 关卡徽章样式
- **WHEN** 渲染关卡时
- **THEN** 标签显示 "LV"
- **AND** 徽章背景使用线性渐变 #2a4a2a → #1a3a1a
- **AND** 边框使用 2px solid #4a8a4a
- **AND** 文字颜色为 #8f8 (浅绿)
- **AND** 文字发光效果 text-shadow: 0 0 10px rgba(136,255,136,0.5)
- **AND** 显示格式 "STAGE X"

### Requirement: LIVES 面板

LIVES 面板 SHALL 使用坦克图标显示剩余生命。

#### Scenario: 生命图标显示
- **WHEN** 渲染生命值时
- **THEN** 标签显示 "LIVES"
- **AND** 每个生命显示一个坦克小图标
- **AND** 图标之间保持 8px 间距
- **AND** 坦克颜色为 #c19a6b (土黄色)