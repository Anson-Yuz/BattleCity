# 修复6个核心Bug：实现像素级原版Battle City复刻

## Why

当前游戏存在6个关键Bug，与原版Battle City (1985)体验严重不符。根据 `openspec/specs/game-core/diffs/original-comparison.md` 的详细对比分析，需要精确修复以下问题：

## What Changes

### Bug 1: 界面与原版差异
**参照**: `openspec/specs/game-core/spec.md`, `original-comparison.md`

当前问题：
- HUD高度24px，应为16px
- 标题画面位置偏移
- PAUSED遮罩0.7，应为0.5
- 缺少原版sprite精确渲染

修复要求：
- HUD高度修正为16px（两行：SCORE/HI/ROUND + TANKS图标）
- 地图从Y=16开始（不是Y=24）
- 标题画面：坦克Y=80, BATTLE Y=104, CITY Y=120, PRESS Y=152
- PAUSED遮罩改为0.5透明度

### Bug 2: 砖墙破坏逻辑
**参照**: `openspec/specs/game-core/spec.md` 砖墙逐子块破坏

当前问题：
- 砖墙可能整块消失而非逐8×8子块

修复要求：
- 砖墙必须由4个8×8子块组成
- 子弹击中仅被击中的子块闪烁1帧（白色）后消失
- 强化子弹（2星以上）摧毁2个子块
- 验证 `hitBrickSubBlock()` 逻辑正确

### Bug 3: 敌人出生点修正
**参照**: `openspec/specs/ai-behavior/spec.md`

当前问题：
- 敌人可能出生在砖墙里
- 缺少生成碰撞预检

修复要求：
- 地图预留3个原版固定出生点（左上/右上/左下）
- 生成前做碰撞预检，出生点有砖墙时执行"削墙"（地板覆写）
- 严禁坦克卡墙

### Bug 4: 边界打击反馈
**参照**: `original-comparison.md` 边界碰撞

当前问题：
- 子弹击中地图外框边界无任何反馈

修复要求：
- 子弹击中边界时产生4×4灰色火花粒子
- 播放对应音效

### Bug 5: 物理碰撞修正
**参照**: `openspec/specs/game-core/spec.md` 碰撞系统

当前问题：
- 坦克间可能重叠
- 子弹可能互相穿过而非抵消

修复要求：
- 坦克-坦克：严格AABB不可重叠，实现推离逻辑
- 子弹互撞：玩家与敌方子弹相遇必须互相抵消消失
- 贴墙滑动：坦克碰到障碍物需滑动而非直接停止

### Bug 6: 基地与子弹伤害
**参照**: `openspec/specs/game-core/diffs/original-comparison.md`

当前问题：
- 子弹击中基地无效果或逻辑错误
- 基地外观不符合原版（应为24×24鹰标+底座）

修复要求：
- 基地HP=1，任何子弹击中基地主体立即爆破→GAME_OVER
- 使用原版素材：24×24高底座+鹰标分层绘制
- 地图生成时保证老鹰周围无砖墙阻挡

## Capabilities

### Modified Capabilities
- `game-core/renderer`: HUD高度修正、标题画面布局、PAUSED遮罩
- `game-core/brick-wall`: 逐子块破坏验证
- `game-core/collision`: AABB碰撞、子弹互抵
- `game-core/base`: 基地24×24结构、GAME_OVER触发
- `ai-behavior/spawn`: 出生点碰撞预检、"削墙"逻辑

## Impact

- **受影响代码**: Game.js, Renderer.js, SpriteManager.js
- **受影响规范**: game-core/spec.md, ai-behavior/spec.md
- **验证文档**: original-comparison.md 逐项验收
