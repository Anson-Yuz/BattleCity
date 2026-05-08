## Context

当前砖墙破坏逻辑过于简化（直接整块消失），缺少原版FC的分段破坏机制。同时边界碰撞处理不完整。

### 原版FC砖墙破坏流程
1. 砖墙由4个8×8子块组成（左上、右上、左下、右下）
2. 每发子弹击中砖墙，只破坏被击中的子块
3. 普通子弹破坏1个子块，强化子弹（2-3星）破坏2个子块
4. 砖墙需要4发子弹完全摧毁
5. 被击中子块先闪烁（变白）1帧，然后消失

### 当前实现问题
- 砖墙使用简单的`map[ty][tx] = T_EMPTY`直接清除
- 没有子块状态跟踪
- 没有逐块破坏视觉效果

## Goals / Non-Goals

**Goals:**
- 实现砖墙4×8×8子块逐块破坏系统
- 子弹击中砖墙时计算局部坐标，确定破坏哪个子块
- 强化子弹一次破坏2个子块
- 边界碰撞产生正确特效和音效

**Non-Goals:**
- 不修改钢铁墙的不可破坏属性
- 不修改水域/森林/冰面的穿透行为

## Decisions

### Decision 1: 砖墙数据结构

**选择**：将砖墙瓦片从单一数值改为4子块状态数组。

**数据结构**：
```javascript
// 每个砖墙瓦片的状态
const brickState = {
    health: 4,        // 剩余子块数
    blocks: [
        [true, true],  // 左上、右上
        [true, true]   // 左下、右下
    ],
    flash: 0          // 闪烁帧计数器
};
```

**替代方案**：
- 地图使用2D数组但值包含状态信息 → 需要新类型标识
- 单独维护brickStates字典 → 拒绝，增加复杂性

### Decision 2: 子块击中判定

**选择**：根据子弹在瓦片内的局部坐标判断击中哪个子块。

```javascript
const localX = bulletX % TILE;  // 0-15
const localY = bulletY % TILE;  // 0-15
const blockX = localX < 8 ? 0 : 1;  // 左或右
const blockY = localY < 8 ? 0 : 1;  // 上或下
```

### Decision 3: 强化子弹破坏逻辑

**选择**：强化子弹（pierce > 0）破坏2个相邻子块。

```javascript
// 破坏主子块
destroyBlock(tx, ty, blockX, blockY);
// 破坏相邻子块（如果存在）
const adjacent = getAdjacentBlock(tx, ty, blockX, blockY, localX, localY);
if (adjacent && brick.health > 1) {
    destroyBlock(tx, ty, adjacent.x, adjacent.y);
}
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| 子块状态增加内存和渲染复杂度 | 使用简洁数据结构，仅砖墙需要 |
| 闪烁动画需要额外渲染逻辑 | 在Renderer中处理flash状态 |

## Open Questions

1. 原版FC砖墙闪烁持续多久？（推测1帧）
2. 砖墙完全破坏前是否有碎裂动画？
