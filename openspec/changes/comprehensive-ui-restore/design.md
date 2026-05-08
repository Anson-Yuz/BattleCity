## Context

游戏UI是用户接触游戏的第一印象。当前实现与game-ui-elements.html规格存在差距，需要全面增强所有视觉元素以还原FC原版风格。

## Goals / Non-Goals

**Goals:**
- 实现所有UI元素的金属/光泽视觉效果
- 保持60fps动画流畅性
- 保留sprite fallback实现

**Non-Goals:**
- 不修改游戏核心逻辑
- 不改变游戏平衡性数值

## Decisions

1. **渲染策略**: 优先使用Canvas2D渐变+阴影实现光泽效果
2. **动画帧率**: 根据元素类型使用不同帧率（爆炸40帧，闪烁30帧等）
3. **Fallback**: sprite加载失败时使用Canvas2D绘制

## Risks / Trade-offs

- [Risk] 性能影响 → Mitigation: 简化背景效果
- [Risk] 多spec同步更新 → Mitigation: 统一变更管理
