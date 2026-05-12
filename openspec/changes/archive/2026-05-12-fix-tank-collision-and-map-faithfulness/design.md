## Context

当前 `src/game/Game.js` 中坦克碰撞检测存在两个问题：

1. **卡墙问题**：坦克碰撞砖墙后无法移动，即使坦克只有部分边缘接触墙壁。当前实现可能在碰撞检测后将坦克完全阻止，导致无法转向或脱离。

2. **滑壁效果缺失**：原版FC Battle City允许坦克在碰撞墙壁时沿墙壁表面滑行。当前实现缺少这一机制。

地图方面，当前关卡数据与原版FC布局基本一致，但需要验证边界情况。

## Goals / Non-Goals

**Goals:**
- 修复坦克碰撞砖墙后卡死的问题
- 实现滑壁效果（碰撞墙壁时可沿另一轴滑动）
- 坦克碰撞后保持移动能力，响应下一个方向输入
- 确保3个关卡地图完全对齐原版FC布局

**Non-Goals:**
- 不修改坦克移动速度或基础参数
- 不修改子弹碰撞行为
- 不修改敌人AI行为

## Decisions

### Decision 1: 分离轴碰撞响应

**选择**：坦克碰撞检测后，在碰撞轴上阻止移动，但在另一轴保持可移动状态。

**实现方式**：
```javascript
// 当前坦克位置
const newX = tank.x + dx;
const newY = tank.y + dy;

// 分轴检测
const canMoveX = !checkCollision(newX, tank.y, tank);
const canMoveY = !checkCollision(tank.x, newY, tank);

// 允许滑壁：某一轴可移动则允许移动
if (canMoveX || canMoveY) {
    tank.x = canMoveX ? newX : tank.x;
    tank.y = canMoveY ? newY : tank.y;
}
```

**替代方案**：
- 整体检测：不区分轴，整体阻止或允许移动 → 拒绝，会导致卡墙
- 对角线检测：检测坦克4个角点 → 当前实现已有此逻辑，需增强

### Decision 2: 碰撞边界计算

**选择**：使用AABB但仅在移动轴方向检测碰撞，保留另一轴的移动权限。

**原理**：当坦克向上移动撞墙时，允许向左/右移动（如果无碰撞），这样实现滑壁效果。

### Decision 3: 关卡地图验证

**选择**：对照level-verification.md逐关检查，确保与原版FC一致。

## Risks / Trade-offs

| Risk | Mitigation |
|------|------------|
| 滑壁效果导致坦克穿越狭窄缝隙 | 仅在碰撞检测确认后允许跨轴移动，限制在像素级 |
| 修改后影响敌人坦克AI行为 | 敌人和玩家使用相同碰撞逻辑，风险可控 |
| 关卡修改可能引入新bug | 使用现有验证矩阵，确保差异可追踪 |

## Open Questions

1. 原版FC坦克碰撞后是否完全停止还是允许滑壁？需要ROM录像确认。
2. 当前实现的角点检测是否正常工作？
