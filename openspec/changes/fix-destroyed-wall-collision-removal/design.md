## Context

当前砖墙破坏后存在碰撞数据残留问题：

### 问题分析

1. **砖墙破坏流程**：
   - 子弹击中砖墙 → 破坏一个子块 → health减1
   - 当health≤0时：`this.map[ty][tx] = T_EMPTY` 并 `delete this.brickStates[key]`
   - 但子弹可能在前一帧已检测到该位置为 `T_BRICK`，导致数据不一致

2. **关键代码路径**：
   ```
   collidesMap() 检查 map[ty][tx] === T_BRICK
   子弹碰撞 检查 map[ty][tx] === T_BRICK
   砖墙破坏后 delete brickStates[key]
   ```

3. **根因**：子弹碰撞和砖墙破坏使用 `this.map[ty][tx]`，而不是检查 `brickStates`。当砖墙最后一子块被破坏后，地图数据立即变为 `T_EMPTY`，但子弹的碰撞检测在同一帧可能已经完成。

### 真正的 bug

问题不在于碰撞数据残留，而在于：

1. **砖墙部分破坏时的碰撞**：当砖墙还有剩余子块时，`map[ty][tx]` 仍为 `T_BRICK`，这实际上是正确的
2. **子弹碰撞检测顺序**：子弹先移动，后检测碰撞。如果子弹击中最后剩余子块，砖墙变为空地，下一帧子弹穿过是正确的

**但用户描述的问题是"已销毁的墙体仍阻挡子弹"**。这说明问题可能是：

- **brickStates 没有正确更新**：`delete this.brickStates[key]` 后，其他代码路径仍可能访问到旧数据


- **collidesMap 在坦克移动时调用**：坦克移动时调用 `collidesMap` 检测 `T_BRICK`，但如果砖墙已变为 `T_EMPTY`，应该不会碰撞

需要检查敌人坦克的预检测逻辑，看 `collidesMap` 在敌人移动决策中的实际行为。

## Goals / Non-Goals

**Goals:**
- 砖墙完全破坏后，该位置不再产生任何碰撞
- 子弹击中已破坏的砖墙位置时应穿透而非被阻挡
- 坦克生成点必须通过完整的地形合法性校验

**Non-Goals:**
- 不修改砖墙逐块破坏的核心逻辑
- 不修改子弹伤害计算

## Decisions

### Decision 1: 统一碰撞数据源

**选择**：`collidesMap()` 和子弹碰撞检测都应同时检查 `map` 和 `brickStates`。

```javascript
// collidesMap 检查逻辑
if (tile === T_BRICK) {
    // 只有当 brickStates 中存在该位置时才认为有碰撞
    if (!this.brickStates[key]) return false;
    return true;
}
```

### Decision 2: 砖墙破坏时同步清理

**选择**：砖墙最后一子块破坏时，确保 `map` 和 `brickStates` 同时更新。

```javascript
if (brick.health <= 0) {
    this.map[ty][tx] = T_EMPTY;  // 地图数据更新
    delete this.brickStates[key]; // 状态数据删除
}
```

### Decision 3: 子弹碰撞时空地检查

**选择**：子弹碰撞检测时，如果 `map[ty][tx] === T_BRICK` 但 `brickStates` 中不存在，则视为空地穿透。

```javascript
if (tile === T_BRICK) {
    const key = `${tx},${ty}`;
    if (!this.brickStates[key]) {
        // 砖墙已完全破坏，视为空地穿透
        continue;
    }
    // 处理砖墙破坏...
}
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| 帧同步问题（子弹移动和碰撞检测不在同一帧） | 确保碰撞检测在子弹移动之后执行 |
| 敌人AI和玩家坦克使用不同的碰撞检测路径 | 统一使用 `collidesMap()` 函数 |
