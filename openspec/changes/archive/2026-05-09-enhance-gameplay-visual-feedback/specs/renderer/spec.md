# Renderer - Visual System Specification - 标题界面增强

## MODIFIED Requirements

### Requirement: 标题界面金属立体字效

**FROM:**
标题界面使用简单 fillRect 绘制坦克矩形。

**TO:**
标题界面 SHALL 实现致敬原版的金属立体字效，包括：

#### Scenario: 标题画面布局
- **WHEN** 游戏在 TITLE 状态渲染标题画面
- **THEN** 画面中央显示 "BATTLE" 和 "CITY" 两行金属立体字
- **AND** 副标题显示 "1985"
- **AND** 下方显示版权信息 "© BANDAI 1985"
- **AND** PRESS SPACE TO START 文字闪烁

#### Scenario: 金属字效果
- **WHEN** 渲染标题文字时
- **THEN** 使用线性渐变模拟金属光泽（#ffffff → #c0c0c0 → #808080）
- **AND** 使用文字阴影模拟立体感 (drop-shadow: 0 4px 8px rgba(0,0,0,0.5))
- **AND** 文字为白色/银色，背景为深色游戏界面

#### Scenario: 坦克精灵渲染
- **WHEN** 游戏在 TITLE 状态渲染标题画面
- **THEN** 玩家坦克（绿色）使用 spriteManager.drawPlayerTank() 绘制于画面左侧
- **AND** 敌方坦克（红色）使用 spriteManager.drawEnemyTank() 绘制于画面右侧
- **AND** 坦克有履带动画效果（每8帧切换精灵帧）
- **AND** 如果 spriteManager.loaded === false，使用 fillRect fallback 绘制

#### Scenario: PRESS ENTER 闪烁
- **WHEN** 标题画面渲染时
- **THEN** PRESS SPACE TO START 文字每30帧切换可见性（0.3 → 1.0 透明度）
- **AND** 造成文字闪烁效果

### Requirement: 履带动画

#### Scenario: 坦克履带动效
- **WHEN** 标题画面渲染坦克时
- **THEN** 履带每 8 帧切换一次精灵帧 (frame = Math.floor(this.frame / 8) % 2)
- **AND** 造成行进中的动画效果

