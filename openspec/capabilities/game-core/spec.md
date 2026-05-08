# Game Core - Core Mechanics Specification

## Purpose

本文档定义Battle City 2.0核心游戏机制，精确匹配FC PPU输出规格。

## Reference

- 原版数据：`openspec/specs/game-core/diffs/original-comparison.md`
- 游戏实现：`src/game/Game.js`
- 精灵管理：`src/renderer/SpriteManager.js`

---

## Requirements

### Requirement: 画布分辨率

游戏 SHALL 显示256x240像素分辨率，精确匹配FC PPU输出。

#### Scenario: 游戏启动
- **WHEN** 游戏初始化
- **THEN** 画布设置为256x240像素
- **AND** 瓦片大小为16x16像素 (TILE=16)
- **AND** 网格为13x13瓦片 (208x208游玩区域)
- **AND** HUD占用顶部16px区域

### Requirement: HUD布局

HUD SHALL 占用顶部16px区域，正确显示分数和生命。

#### Scenario: HUD显示（per original-comparison.md）
- **WHEN** 游戏渲染HUD时
- **THEN** Y=0-7: 第1行 "SCORE 0  HI 2000  ROUND 1"
- **AND** Y=8-15: 第2行 "TANKS ■■■" (坦克图标表示生命)
- **AND** 地图从 Y=16 开始

### Requirement: 坦克移动

玩家 SHALL 使用WASD/方向键控制坦克，坦克不可穿越墙壁。

#### Scenario: 玩家移动
- **WHEN** 玩家按下W/方向键上
- **THEN** 坦克向上移动1px/帧
- **WHEN** 玩家按下S/方向键下
- **THEN** 坦克向下移动1px/帧
- **WHEN** 坦克遇到砖墙或钢铁
- **THEN** 坦克被阻挡无法移动

### Requirement: 坦克碰撞（AABB）

坦克之间 SHALL 使用AABB碰撞检测，不可重叠。

#### Scenario: 两辆坦克相遇
- **WHEN** 两辆坦克移动到重叠位置
- **THEN** 使用AABB碰撞检测
- **AND** 计算重叠区域
- **AND** 按最小重叠方向分离两坦克
- **AND** 两坦克都不能进入对方空间

### Requirement: 战斗系统

玩家 SHALL 根据火力等级发射子弹，子弹可摧毁地形和敌人。

#### Scenario: 子弹击中砖墙（逐子块破坏）
- **WHEN** 子弹接触砖墙瓦片
- **THEN** 砖墙由4个8x8子块组成（左上、右上、左下、右下）
- **AND** 被击中的8x8子块闪烁1帧（变白/反色）
- **AND** 闪烁结束后该子块永久消失
- **AND** 子弹被移除

#### Scenario: 普通子弹vs强化子弹
- **WHEN** 普通子弹（0-1星）击中砖墙
- **THEN** 每发子弹摧毁1个子块
- **AND** 完整砖墙需要4发子弹摧毁
- **WHEN** 强化子弹（2-3星）击中砖墙
- **THEN** 每发子弹摧毁2个子块（被击中+1个相邻）
- **AND** 完整砖墙只需2发子弹摧毁

#### Scenario: 子弹击中敌人
- **WHEN** 子弹接触敌方坦克碰撞箱
- **THEN** 敌方坦克受伤害（根据HP）
- **AND** 子弹被移除

#### Scenario: 子弹互抵
- **WHEN** 玩家子弹与敌方子弹相遇
- **THEN** 双方子弹同时被销毁
- **AND** 产生小型爆炸效果

#### Scenario: 子弹击中基地
- **WHEN** 任何子弹击中基地鹰标
- **THEN** baseAlive = false
- **AND** 触发基地爆炸效果
- **AND** 游戏进入GAME_OVER状态

### Requirement: 敌人出生

敌人 SHALL 从固定点生成，不能出生在砖墙内。

#### Scenario: 出生点检测
- **WHEN** 敌人在出生点准备生成
- **THEN** 系统检测该出生点是否有砖墙
- **IF** 出生点是砖墙
- **THEN** 执行"削墙"：清除该砖墙格子

#### Scenario: 出生点预热
- **WHEN** 敌人生成完成
- **THEN** spawnImmune = 2帧预热期
- **AND** 预热期内敌人不受伤害

### Requirement: 道具系统

玩家 SHALL 收集6种道具获得不同效果。

#### Scenario: 星星效果
- **WHEN** 玩家接触星星道具
- **THEN** 火力等级+1（最高3级）
- **AND** 道具消失

#### Scenario: 炸弹效果
- **WHEN** 玩家接触炸弹道具
- **THEN** 所有敌人立即销毁
- **AND** 产生爆炸效果
- **AND** 道具消失

#### Scenario: 时钟效果
- **WHEN** 玩家接触时钟道具
- **THEN** 所有敌人冻结10秒
- **AND** 敌人停止移动和射击
- **AND** 道具消失

#### Scenario: 头盔效果
- **WHEN** 玩家接触头盔道具
- **THEN** 玩家无敌7.5秒
- **AND** 所有敌方子弹被弹开
- **AND** 道具消失

#### Scenario: 铁锹效果
- **WHEN** 玩家接触铁锹道具
- **THEN** 基地周围变为钢铁保护30秒
- **AND** 道具消失

#### Scenario: 坦克效果
- **WHEN** 玩家接触坦克道具
- **THEN** 玩家获得+1生命
- **AND** 道具消失

### Requirement: 边界打击反馈

子弹击中地图边界 SHALL 产生爆炸效果。

#### Scenario: 玩家子弹超出边界
- **WHEN** 玩家子弹超出游戏边界（上/左/下/右）
- **THEN** 子弹销毁
- **AND** 在边界位置产生小型爆炸效果

#### Scenario: 敌方子弹超出边界
- **WHEN** 敌方子弹超出游戏边界
- **THEN** 子弹销毁
- **AND** 在边界位置产生小型爆炸效果

---

## 坦克规格（from Game.js ENEMY_DATA）

| 类型 | 颜色 | 速度 | HP | 生成率 |
|------|------|------|-----|--------|
| 玩家 | #FFD700 | 2.0 | 1 | - |
| 轻型(E_LIGHT) | #808080 | 1.0 | 1 | 20% |
| 速度型(E_SPEED) | #00BFFF | 2.0 | 1 | 20% |
| 中型(E_MEDIUM) | #32CD32 | 1.0 | 1 | 35% |
| 重型(E_HEAVY) | #4169E1 | 1.0 | 4 | 15% |

## 关卡配置（from Game.js LEVELS）

| 关卡 | 敌人数量 | 波次 | 特色地形 |
|------|----------|------|----------|
| 1 | 20 | 5×4 | 经典砖墙迷宫 |
| 2 | 30 | 5×6 | 对称布局含水 |
| 3 | 40 | 8×5 | 复杂迷宫钢铁森林 |

---

## Goals

- 像素级精确256x240分辨率
- 逐8x8子块砖墙破坏
- AABB坦克碰撞
- 6种道具效果

## Non-Goals

- 多人游戏
- 关卡编辑器