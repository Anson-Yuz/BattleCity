## Context

时间停止道具激活时 `enemiesFrozen = true`，原版 `updateEnemies()` 直接 `return`，导致死亡检测也被跳过。玩家子弹仍可命中敌人（`checkCollisions` 独立运作），但死亡结算延迟到冻结结束。

## Goals / Non-Goals

**Goals:**
- 冻结时敌人静止不动（不移动不射击）
- 冻结时敌人可被击杀，伤害即时结算
- 击杀后正常出爆炸特效和掉落道具

**Non-Goals:**
- 不改变冻结持续时间
- 不修改敌人属性或行为

## Decisions

将 `if (this.enemiesFrozen) return;` 改为在循环内部处理冻结：冻结时跳过移动/射击，但仍执行死亡检测和爆炸特效。

## Risks / Trade-offs

无风险，这是逻辑重组织，不改变游戏规则。