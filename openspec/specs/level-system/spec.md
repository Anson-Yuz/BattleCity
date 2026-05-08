# Level System Specification

## Overview

关卡系统负责管理游戏地图数据、地形元素和关卡进度。

## Capabilities

- `level-data`: 关卡地形数据存储
- `level-progression`: 关卡进度管理
- `level-verification`: 关卡元素对照验证

## Level Data Structure

```javascript
// 13x13 网格，每格16像素
// 地形类型: T_EMPTY=0, T_BRICK=1, T_STEEL=2, T_WATER=3, T_FOREST=4, T_ICE=5, T_BASE=6

const LEVELS = [
    // 第1关 - 经典布局
    [
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=0
        [0,0,0,0,0,0,0,0,0,0,0,0,0],  // y=1
        [0,0,1,1,1,1,1,1,1,1,1,0,0],  // y=2  顶部掩护
        // ...
    ],
    // 第2关 - 对称布局
    // 第3关 - 迷宫布局
];
```

## Terrain Types

| Type | Value | Destructible | Bullet Pass | Tank Pass |
|------|-------|--------------|-------------|-----------|
| Empty | 0 | - | - | - |
| Brick | 1 | Yes (1 hit) | No | No |
| Steel | 2 | No | No | No |
| Water | 3 | - | Yes | No |
| Forest | 4 | - | Yes | - |
| Ice | 5 | - | Yes | - |
| Base | 6 | Yes | No | - |

## Ice Sliding Behavior

当坦克位于冰面(T_ICE)时：
1. 坦克保持当前方向滑行
2. 不响应新的方向输入（保持惯性）
3. 撞墙或离开冰面时结束滑行状态

```javascript
// Ice sliding state
iceSliding: boolean      // 是否在滑行
iceDirection: number      // 滑行方向

// Detection: 检查坦克中心点所在格子
const centerTX = Math.floor((tankX + 8) / TILE);
const centerTY = Math.floor((tankY + 8) / TILE);
const onIce = map[centerTY][centerTX] === T_ICE;
```

## Level Progression

| Level | Total Enemies | Enemies per Wave | Wave Interval |
|-------|---------------|------------------|--------------|
| 1 | 20 | 4 | 1800 frames (30s) |
| 2 | 30 | 5 | 1500 frames (25s) |
| 3 | 40 | 5 | 1200 frames (20s) |

## Base Protection

基地位于(6,12)格，周围3x3砖墙保护：
```
y=11: [0,0,1,1,1,0,0,6,0,0,1,1,0]
y=12: [0,0,1,0,0,0,0,0,0,0,0,1,0]
```

## Spawn Points

四个固定敌人出生点（角落）：
```javascript
const SPAWN_POINTS = [
    {x: 0, y: 0},   // 左上
    {x: 12, y: 0},  // 右上
    {x: 0, y: 12},  // 左下
    {x: 12, y: 12}  // 右下
];
```

## Level Verification

See: `level-verification.md` for detailed comparison with original FC layout.
