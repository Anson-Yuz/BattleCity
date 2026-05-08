# Title Screen Specification

## Purpose

定义标题界面的完整视觉规格，包括金属字效、精灵渲染和动画效果。

---

## ADDED Requirements

### Requirement: 金属立体字效果

#### Scenario: BATTLE CITY 标题渲染
- **WHEN** 游戏在 TITLE 状态渲染标题画面
- **THEN** "BATTLE" 和 "CITY" 使用白色→银色金属渐变
- **AND** 文字有阴影产生立体感（阴影偏移x+2, y+2）
- **AND** 字体为 "Press Start 2P" 或 monospace fallback
- **AND** 位置居中偏上

#### Scenario: 副标题和版权
- **WHEN** 渲染标题画面时
- **THEN** "1985" 显示在主标题下方（#666灰色）
- **AND** "© BANDAI 1985" 显示在底部（#444灰色）

### Requirement: 坦克精灵渲染

#### Scenario: 玩家坦克显示
- **WHEN** 渲染标题画面坦克时
- **THEN** 如果 spriteManager.loaded === true，使用 spriteManager.drawPlayerTank()
- **AND** 位置在画面左侧 (x=80, y=72)
- **AND** 方向向右 (DIR_RIGHT)

#### Scenario: 敌方坦克显示
- **WHEN** 渲染标题画面坦克时
- **THEN** 如果 spriteManager.loaded === true，使用 spriteManager.drawEnemyTank(E_RED, DIR_LEFT)
- **AND** 位置在画面右侧 (x=160, y=72)
- **AND** 使用红色坦克类型

#### Scenario: 履带动画
- **WHEN** 坦克渲染时
- **THEN** frame = Math.floor(this.frame / 8) % 2
- **AND** 传入 spriteManager 的 frame 参数

#### Scenario: Fallback 渲染
- **WHEN** spriteManager.loaded === false
- **THEN** 使用 _drawTitleTank() 方法绘制坦克
- **AND** 玩家坦克绿色，敌方坦克红色

### Requirement: PRESS SPACE 闪烁

#### Scenario: 启动文字动画
- **WHEN** 渲染标题画面时
- **THEN** PRESS SPACE TO START 文字以 1.2 秒周期闪烁
- **AND** 使用 Math.sin(this.frame * 0.08) > 0 判断可见性
- **AND** 颜色为白色 (#FFF)

### Requirement: 背景效果

#### Scenario: 复古背景
- **WHEN** 渲染标题画面背景
- **THEN** 使用径向渐变 (#1a1a25 → #0a0a12)
- **AND** 叠加水平扫描线效果 (rgba(0,0,0,0.1)，每4px一条)
