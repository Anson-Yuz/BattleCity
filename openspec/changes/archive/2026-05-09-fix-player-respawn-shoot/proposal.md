## Why

玩家坦克死亡重生后，按空格无法发射子弹。根因是重生时 `player.alive` 未被重置为 `true`，导致 `update()` 中的 `if (!this.player || !this.player.alive) return;` 直接返回，射击逻辑被完全跳过。

## What Changes

- 修复 `playerHit()` 重生逻辑：添加 `this.player.alive = true;` 重置存活状态
- 玩家坦克重生后能立即正常射击，不受任何影响

## Capabilities

### Modified Capabilities

- `player-tank-control`: 重生后射击功能修复 — 之前重生时未重置 `alive` 状态导致射击被阻止

## Impact

- `src/game/Game.js` 中的 `playerHit()` 方法