# AI Behavior - Enemy AI Specification

## Purpose

定义敌方坦克AI行为，包括移动决策、生成系统、攻击行为。

## Reference

- 游戏实现：`src/game/Game.js` (line 451-502 敌人AI)
- 生成系统：`src/game/Game.js` (line 846-900 敌人生成)

---

## Requirements

### Requirement: 敌人生成

敌人 SHALL 从固定点生成，不能出生在砖墙内。

#### Scenario: 出生点检测
- **WHEN** 敌人在出生点准备生成
- **THEN** 系统检测该出生点是否有砖墙
- **IF** 出生点是砖墙
- **THEN** 执行"削墙"：清除该砖墙格子

#### Scenario: 安全出生
- **WHEN** 敌人生成时
- **THEN** 出生点必须为空地或只被砖墙占据
- **AND** 坦克不能卡在砖墙里出生

#### Scenario: 出生点固定位置
- **WHEN** 关卡加载时
- **THEN** 地图有4个固定敌人生成点
- **AND** 顶部2个: (0,0), (12,0)
- **AND** 底部2个: (0,12), (12,12)

### Requirement: 出生预热

敌人生成后 SHALL 有短暂无敌时间。

#### Scenario: 预热期
- **WHEN** 敌人生成完成
- **THEN** spawnImmune = 2帧预热期
- **AND** 预热期内不受玩家子弹伤害

### Requirement: 敌方移动AI

敌人 SHALL 展现原版AI行为模式。

#### Scenario: 方向选择
- **WHEN** 敌人需要改变方向（每60帧或撞墙）
- **THEN** 80%概率选择朝向玩家方向
- **AND** 20%概率随机选择其他方向

#### Scenario: 移动方向映射
- **WHEN** 敌人朝向玩家
- **THEN** 根据玩家相对位置选择方向（上/下/左/右）
- **AND** 优先选择能接近玩家的方向

#### Scenario: 遇到障碍
- **WHEN** 敌人遇到墙壁无法前进
- **THEN** 随机选择其他方向
- **AND** 继续尝试移动

#### Scenario: 冰面行为
- **WHEN** 敌人在冰面上移动
- **THEN** 坦克保持滑动方向直到离开冰面或撞墙

### Requirement: 敌人射击AI

敌人 SHALL 具备有限射击能力。

#### Scenario: 射击判断
- **WHEN** 敌人检测到与玩家在同一直线
- **THEN** 敌人可以发射子弹
- **AND** 子弹朝向玩家方向

#### Scenario: 射击冷却
- **WHEN** 敌人发射子弹后
- **THEN** 需等待冷却时间才能再次射击

---

## 敌人属性（from Game.js）

| 类型 | 颜色 | 速度 | HP | 行为特点 |
|------|------|------|-----|----------|
| E_LIGHT | #808080 | 1.0 | 1 | 基础型 |
| E_SPEED | #00BFFF | 2.0 | 1 | 快速型 |
| E_MEDIUM | #32CD32 | 1.0 | 1 | 速射型(子弹3px/帧) |
| E_HEAVY | #4169E1 | 1.0 | 4 | 重型需4发 |
| E_RED | #FF0000 | 1.0 | 1 | 闪烁型(1:1交替) |

---

## Goals

- 原版AI行为还原（80%朝向玩家）
- 4种敌人类型差异化
- 波次生成系统

## Non-Goals

- 复杂路径寻找
- 队友配合AI