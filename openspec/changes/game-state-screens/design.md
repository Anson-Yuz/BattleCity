## Context

游戏状态画面是玩家交互的重要组成部分，需要通过视觉反馈传达当前游戏状态。参考 `game-ui-elements.html` 实现四种状态画面。

## Goals / Non-Goals

**Goals:**
- 实现 Countdown 倒计时画面（大号脉冲数字）
- 实现 Pause 暂停画面（闪烁文字 + 半透明遮罩）
- 实现 Stage Clear 通关画面（绿色发光文字 + bonus）
- 实现 Game Over 结束画面（红色闪烁文字）

**Non-Goals:**
- 不改变状态转换逻辑，只改变视觉效果
- 不添加声音反馈（由 SoundManager 处理）

## Decisions

### 1. Countdown 画面
```
- 数字尺寸: 8rem 字体，加粗 900
- 颜色: 白色 #fff
- 背景: 径向渐变 #1a1a25 → #0a0a12
- 动画: scale(1) → scale(1.1) 脉冲，1s 周期
- 标签: "GET READY" 0.8rem，#666，letter-spacing 4px
```

### 2. Pause 画面
```
- 文字: "PAUSE" 3rem，加粗 900，letter-spacing 15px
- 颜色: 白色 #fff
- 背景遮罩: rgba(20,20,30,0.95) → rgba(10,10,15,0.98) 径向渐变
- 动画: opacity 1 → 0.5 闪烁，1.5s 周期
- 提示: "PRESS P TO RESUME" 0.7rem，#555
```

### 3. Stage Clear 画面
```
- 文字: "STAGE CLEAR" 2.5rem，加粗 900
- 样式: 绿色渐变 #8f8 → #4a6a4a 垂直渐变
- 发光: drop-shadow 20px → 40px 脉动
- Bonus: "+1000" 1.2rem，#ffcc00
- 背景: 径向渐变 #1a251a → #0a150a
```

### 4. Game Over 画面
```
- 文字: "GAME OVER" 3rem，加粗 900，letter-spacing 10px
- 颜色: 红色 #f66
- 发光: text-shadow 30px + 60px 红色
- 动画: opacity 闪烁（0%, 90%, 100% 显示；92%, 98% 变暗）
- 背景: 径向渐变 #251a1a → #150a0a
- 提示: "PRESS SPACE TO CONTINUE" 0.7rem，#555
```

## Risks / Trade-offs

- [风险] 动画性能
  - mitigation: 使用 CSS animation 而非 JS 动画
- [风险] 状态切换时的视觉平滑
  - mitigation: 使用 opacity 过渡而非直接切换