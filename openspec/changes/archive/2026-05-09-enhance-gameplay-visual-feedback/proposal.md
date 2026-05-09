# Proposal: 修复原版FC规格差异 - 完整修复

## Why

当前游戏存在8个严重问题：爆炸效果短暂、子弹击中敌人缺乏反馈、子弹击中边界无效果、敌人生成卡墙不断转向、标题界面使用矩形而非sprite渲染、**敌方坦克生成系统不符合原版FC**、**冰面滑动系统缺失**、**所有关卡缺失钢铁墙/水域/森林/冰面**。这些问题使游戏缺乏原版FC的打击感、视觉效果和游戏性。

## What Changes

1. **爆炸效果增强**：爆炸从15帧延长至40帧（4阶段），添加屏幕震动反馈
2. **子弹击中敌人反馈**：击中敌人立即触发小型爆炸+屏幕震动+击中音效
3. **子弹击中边界效果**：子弹碰到边界时显示"啵"小型爆炸+音效
4. **敌人生成AI改进**：添加前方障碍物预检测，解决卡墙疯转问题
5. **标题界面sprite渲染**：使用SpriteManager绘制坦克sprite替代矩形
6. **敌方坦克生成系统**：实现原版FC固定队列，第3/10/17号红色闪烁坦克必掉道具
7. **冰面滑动系统**：实现冰面上坦克保持方向滑行的原版FC行为
8. **关卡地形完整化**：为3个关卡添加钢铁墙、水域、森林、冰面地形

## Capabilities

### New Capabilities
- `explosion-system`: 爆炸效果系统，支持多阶段爆炸和屏幕震动
- `hit-feedback`: 击中反馈系统，统一的击中爆炸/音效/震动反馈
- `enemy-ai-improved`: 改进的敌人生成AI，带前方预检测
- `enemy-queue-system`: 原版FC固定敌人队列生成系统
- `ice-sliding`: 冰面滑动系统
- `level-terrain-complete`: 完整6种地形的关卡系统

### Modified Capabilities
- `renderer`: 修改标题界面渲染，使用sprite替代fallback矩形
- `game-core`: 修改子弹碰撞边界行为，添加视觉反馈；添加原版常量定义

## Impact

- 修改 `src/game/Game.js`：碰撞检测、爆炸系统、AI移动逻辑、敌人生成队列、冰面滑动、关卡地形、PLAYER_SPEED等常量
- 修改 `src/renderer/Renderer.js`：标题画面渲染
- 新增屏幕震动系统（shakeTimer + shakeIntensity）