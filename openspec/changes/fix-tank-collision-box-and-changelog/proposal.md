## Why

CHANGELOG.md 中标注的4个未完成功能中，有3个（水面2帧动画、森林穿透、冰面滑行）已在代码中实现但标注过时。同时坦克碰撞箱存在内部不一致：移动使用12×12但坦克间碰撞使用14×14，与原版FC规格不符。

## What Changes

1. **更新 CHANGELOG.md 标注**：水面2帧动画、森林穿透、冰面滑行3项从 ❌ 改为 ✅
2. **修复坦克碰撞箱尺寸**：统一移动碰撞与坦克间碰撞为14×14
3. **更新 collision-system 规格文档**：将坦克碰撞箱从12×12改为14×14

## Capabilities

### New Capabilities
<!-- No new capabilities being introduced -->

### Modified Capabilities
- `collision-system`: 坦克碰撞箱从 12×12 改为 14×14（匹配原版FC规格）
- `game-terrain`: 水面动画、森林穿透、冰面滑行标注更新

## Impact

- `src/game/Game.js`: 移动碰撞检测参数修改
- `openspec/specs/collision-system/spec.md`: 规格文档更新
- `CHANGELOG.md`: 标注状态更新
