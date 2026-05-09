## Why

时间停止道具（时钟图标）激活后，敌人被冻结但玩家子弹击中敌人时伤害不即时生效，而是延迟到冻结结束后才结算。这不符合原版FC时间果实规则：暂停期间可以正常击杀敌人。

## What Changes

- 修改 `updateEnemies()` 在冻结时仍执行死亡检测和爆炸特效
- 玩家子弹击中冻结敌人时即时掉血、当场死亡、正常出爆炸特效和掉落道具

## Capabilities

### New Capabilities

- `enemy-freeze`: 新增时间停止功能规格 — 冻结期间敌人保持静止但可被击杀，伤害即时结算

## Impact

- `src/game/Game.js` 中的 `updateEnemies()` 方法