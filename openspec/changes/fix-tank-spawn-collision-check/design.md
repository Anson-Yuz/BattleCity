## Context

当前敌方坦克从4个固定角落SPAWN_POINTS生成，但这些位置可能已被砖墙覆盖（如第1关顶部y=0有出生点但两侧有钢铁墙）。需要添加生成前碰撞校验。

## Goals / Non-Goals

**Goals:**
- 敌方/玩家坦克生成前校验出生点是否有效
- 如位置无效，自动查找附近最近的有效空地
- 从根源杜绝穿墙出生

**Non-Goals:**
- 不修改SPAWN_POINTS原始位置定义
- 不修改敌人AI行为

## Decisions

### Decision 1: 有效出生点检测

**选择**：添加 `isValidSpawnPoint(x, y)` 函数，检测指定位置是否可生成坦克。

```javascript
isValidSpawnPoint(x, y) {
    // 检测4个角点是否被阻挡
    const corners = [
        { x: x + 2, y: y + 2 },
        { x: x + 12, y: y + 2 },
        { x: x + 2, y: y + 12 },
        { x: x + 12, y: y + 12 }
    ];

    for (const c of corners) {
        const tx = Math.floor(c.x / TILE);
        const ty = Math.floor(c.y / TILE);
        if (tx < 0 || tx >= GRID_W || ty < 0 || ty >= GRID_H) return false;
        const tile = this.map[ty][tx];
        if (tile === T_BRICK || tile === T_STEEL || tile === T_WATER) return false;
    }
    return true;
}
```

### Decision 2: 查找最近有效位置

**选择**：从原始位置向四周螺旋扩展搜索。

```javascript
findValidSpawnPoint(spawnX, spawnY, preferredDir) {
    // 优先方向搜索
    const dirs = getDirsInOrder(preferredDir);
    for (const dir of dirs) {
        for (let dist = 0; dist <= 3; dist++) {
            const x = spawnX * TILE + DX[dir] * dist * TILE;
            const y = spawnY * TILE + DY[dir] * dist * TILE;
            if (isValidSpawnPoint(x, y)) return { x, y };
        }
    }
    // 回退：全方向搜索
    for (let d = 0; d < 4; d++) {
        for (let dist = 0; dist <= 3; dist++) {
            const x = spawnX * TILE + DX[d] * dist * TILE;
            const y = spawnY * TILE + DY[d] * dist * TILE;
            if (isValidSpawnPoint(x, y)) return { x, y };
        }
    }
    return null;  // 找不到有效位置
}
```

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| 搜索最近有效位置增加生成延迟 | 搜索范围小（0-3格），性能可接受 |
| 找不到有效位置 | 回退到原始位置，让坦克自己"挤出来" |
