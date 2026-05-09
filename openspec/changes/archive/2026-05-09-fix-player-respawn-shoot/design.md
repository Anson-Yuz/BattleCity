## Context

`playerHit()` 在玩家死亡重生时，重生分支遗漏了 `this.player.alive = true;` 导致重生后 `alive` 为 `undefined`，被 `update()` 中 `if (!this.player || !this.player.alive) return;` 阻断。

## Goals / Non-Goals

**Goals:**
- 重生时正确重置 `player.alive = true`

**Non-Goals:**
- 不涉及重生位置、方向等逻辑调整

## Decisions

在 `playerHit()` 的重生分支（第 1350 行附近）添加 `this.player.alive = true;`。

## Risks / Trade-offs

无风险，这是缺失状态的重置。