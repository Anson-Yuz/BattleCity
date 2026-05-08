## Why

当前游戏的UI元素未能完全还原FC原版Battle City的视觉风格。根据game-ui-elements.html规格，需要全面增强所有游戏界面元素的视觉效果，包括：标题画面金属字效、游戏状态画面、道具系统、地形渲染、敌方坦克、子弹、爆炸动画等。

## What Changes

- **标题画面**: 金属立体字效 + 精灵坦克 + 复古扫描线背景
- **游戏HUD**: 战术风格数字面板 + 生命坦克图标
- **游戏状态**: Countdown脉冲/Pause闪烁/Stage Clear发光/Game Over闪烁
- **道具系统**: 6种原版道具增强光泽质感
- **地图地形**: 砖墙/钢铁/水域/森林/冰面/基地的光影效果
- **敌方坦克**: 5种类型灰色复古配色
- **子弹类型**: 敌我区分 + 高级光泽效果
- **爆炸动画**: 4阶段渐进式爆炸 + 4种击中特效

## Capabilities

### New Capabilities
- `title-screen`: 标题界面完整规格
- `hud`: 游戏HUD面板规格
- `game-states`: 游戏状态画面规格
- `powerups`: 道具系统规格
- `terrain`: 地图地形规格
- `enemy-tanks`: 敌方坦克规格
- `bullets`: 子弹类型规格
- `explosions`: 爆炸动画规格

### Modified Capabilities
- `renderer`: 更新渲染规格以支持上述所有UI元素

## Impact

- `src/game/Game.js`: 多个render方法增强
- `src/renderer/SpriteManager.js`: 精灵渲染增强
- `openspec/changes/enhance-gameplay-visual-feedback/specs/renderer/spec.md`: 更新的渲染规格
