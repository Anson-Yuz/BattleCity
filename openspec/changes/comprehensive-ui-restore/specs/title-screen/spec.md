# Title Screen Specification

## Purpose

定义标题界面的完整视觉规格。

---

## ADDED Requirements

### Requirement: 金属立体字效果

#### Scenario: BATTLE CITY 标题渲染
- **WHEN** 游戏在 TITLE 状态渲染标题画面
- **THEN** "BATTLE" 和 "CITY" 使用白色→银色金属渐变
- **AND** 文字有阴影产生立体感（先绘制的黑色文字偏移x+2, y+2）
- **AND** 字体为 "Press Start 2P" 或 monospace fallback
- **AND** 位置居中偏上

#### Scenario: 副标题和版权
- **WHEN** 渲染标题画面时
- **THEN** "1985" 显示在主标题下方（#666灰色）
- **AND** "© BANDAI 1985" 显示在底部（#444灰色）

### Requirement: PRESS SPACE 闪烁

#### Scenario: 启动文字动画
- **WHEN** 渲染标题画面时
- **THEN** PRESS SPACE TO START 文字以约1.2秒周期闪烁
- **AND** 使用 Math.sin(this.frame * 0.08) > 0 判断可见性

### Requirement: 背景效果

#### Scenario: 复古背景
- **WHEN** 渲染标题画面背景
- **THEN** 使用径向渐变 (#1a1a25 → #0a0a12)
- **AND** 叠加水平扫描线效果 (每4px一条，半透明黑色)
