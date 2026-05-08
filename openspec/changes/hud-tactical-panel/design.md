## Context

当前游戏 HUD 使用简单的文字显示（SCORE: 0 HI: 2000 ROUND: 1），缺乏视觉层次感。参考 `game-ui-elements.html` 中的战术风格数字面板，需要实现：
- 黑色半透明面板背景
- 金色/绿色等彩色数字
- 坦克图标表示生命值
- 军旅风格关卡徽章

## Goals / Non-Goals

**Goals:**
- 实现战术风格 HUD 四面板布局（SCORE/HIGH/LV/LIVES）
- 面板使用 2px #333 边框，4px 圆角
- 数字使用 tabular-nums 等宽字体
- 生命值使用坦克小图标显示

**Non-Goals:**
- 不改变 HUD 的数据逻辑，只改变视觉呈现
- 不修改游戏核心玩法

## Decisions

### 1. 面板布局
采用四面板水平排列：
```
[SCORE面板] [HIGH面板] [LV面板] [LIVES面板]
```
每面板最小宽度 120px，使用 flex 布局分布。

### 2. 数字渲染
- SCORE: 金色 (#ffcc00)，1.5rem 字体
- HIGH: 白色 (#fff)，1.5rem 字体
- LV: 绿色军旅徽章样式
- LIVES: 坦克图标排列

### 3. 面板样式
```css
.hud-panel {
  background: rgba(0,0,0,0.4);
  border: 2px solid #333;
  border-radius: 4px;
  padding: 15px 20px;
  min-width: 120px;
}
```

## Risks / Trade-offs

- [风险] 像素风格与战术面板风格的平衡
  -  mitigation: 面板保持简洁，不添加过度装饰
- [风险] 移动端适配
  -  mitigation: 使用 min-width 确保最小尺寸