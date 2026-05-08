## Context

当前 Battle City 2.0 的 UI 沿用原版 FC 的朴素设计，缺乏视觉吸引力。新的霓虹赛博朋克风格将在保留 16-bit 像素艺术精髓的同时，注入现代视觉元素。

## Goals / Non-Goals

**Goals:**
- 标题画面：像素坦克带霓虹光晕动画，文字带扫描线效果
- HUD：霓虹配色 (#00FFFF, #FF00FF, #FFD700) + 扫描线纹理背景
- 状态覆盖层：呼吸灯边框动画，文字脉冲闪烁
- 道具图标：霓虹光晕 + 动态闪烁
- 爆炸特效：霓虹渐变色彩 + 粒子扩散

**Non-Goals:**
- 不改变游戏核心机制和玩法
- 不添加 3D 效果或非像素元素
- 不支持动态颜色自定义（固定配色方案）

## Decisions

1. **NeonRenderer 类 - 集中管理所有霓虹效果**
   - `drawNeonRect()` - 霓虹边框矩形
   - `drawNeonText()` - 发光文字
   - `drawScanline()` - 扫描线叠加
   - `drawGlow()` - 光晕效果
   - 所有效果基于 Canvas shadowBlur，不使用额外纹理

2. **配色系统固定化**
   - Primary: `#00FFFF` (青色)
   - Secondary: `#FF00FF` (品红)
   - Accent: `#FFD700` (金色)
   - Warning: `#FF4444` (红色)
   - Background: `#0A0A14` (深蓝黑)

3. **动画系统使用帧计数**
   - 利用现有 `this.frame` 计数器
   - 动画周期用 `Math.floor(this.frame / N) % 2` 实现闪烁
   - 呼吸灯用 `Math.sin(this.frame * 0.1)` 缓动

4. **向后兼容性**
   - 所有新渲染方法有 `if (this.neonEnabled)` 检查
   - 可通过 `game.neonEnabled = false` 切回原版模式

## Risks / Trade-offs

- [风险] 霓虹效果可能影响低性能设备 → [缓解] 提供开关切换
- [风险] 过多动画可能导致视觉干扰 → [缓解] 仅在 UI 状态应用，不影响游戏画面
- [权衡] 光晕效果基于 shadowBlur，性能开销可接受

## Open Questions

- 是否需要音量可视化等音效反馈的视觉增强？
- 玩家坦克是否也应用霓虹光晕？（当前仅 UI 元素）