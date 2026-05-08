## Context

子弹是游戏战斗的核心元素，需要通过颜色和效果区分敌我子弹。参考 `tank-ui-designs-v2.html` 和 `game-ui-elements.html` 实现精细化渲染。

## Goals / Non-Goals

**Goals:**
- 实现我方子弹（黄色，50x50px 画布）
- 实现敌方子弹（金黄色）
- 实现穿透弹（青色）
- 所有子弹：径向渐变 + 高光 + 发光效果

**Non-Goals:**
- 不改变子弹的碰撞逻辑
- 不改变子弹的速度数值

## 子弹规格

### 我方子弹
```
- 颜色: #ffff00
- 光晕: #ffff00
- 画布: 50x50px
- 中心: (25, 25)
- 半径: 径向渐变 0→12px
- 核心: 5px 实心圆
- 高光: 2px 白色偏移 (-2, -2)
```

### 敌方子弹
```
- 颜色: #ffcc00
- 光晕: #ffcc00
- 其他同我方子弹
```

### 穿透弹
```
- 颜色: #00ffff
- 光晕: #00ffff
- 其他同我方子弹
```

### 径向渐变
```javascript
const gradient = ctx.createRadialGradient(25, 25, 0, 25, 25, 12);
gradient.addColorStop(0, color);        // 中心实心
gradient.addColorStop(0.5, color);      // 渐变到边缘
gradient.addColorStop(1, 'transparent'); // 边缘透明
```

### 发光效果
```javascript
ctx.shadowColor = glow;
ctx.shadowBlur = 10;
```