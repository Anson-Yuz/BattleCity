# Enemy Queue System Specification

## Purpose

定义原版FC固定敌人队列生成系统，确保敌人按固定顺序生成，第3/10/17号红色闪烁坦克必定掉落道具。

---

## ADDED Requirements

### Requirement: 固定敌人队列

敌人 SHALL 按固定20只队列顺序生成，不再使用纯随机。

#### Scenario: 第1波敌人生成
- **WHEN** 第1-4只敌人生成时
- **THEN** 按 ENEMY_QUEUE[0-3] 顺序生成
- **AND** 第3只(E_RED)设置 bonus=true

#### Scenario: 第2波敌人生成
- **WHEN** 第5-8只敌人生成时
- **THEN** 按 ENEMY_QUEUE[4-7] 顺序生成
- **AND** 第10只(E_RED)设置 bonus=true

#### Scenario: 第3-5波敌人生成
- **WHEN** 第9-20只敌人生成时
- **THEN** 按 ENEMY_QUEUE[8-19] 顺序生成
- **AND** 第17只(E_RED)设置 bonus=true

### Requirement: 红色闪烁坦克

第3、10、17号敌人 SHALL 表现为红色闪烁状态，必定掉落道具。

#### Scenario: 红色闪烁坦克生成
- **WHEN** enemiesSpawned 为 3、10 或 17 时
- **THEN** 该敌人类型必须为 E_RED
- **AND** 设置 e.bonus = true
- **AND** 该坦克闪烁显示（每8帧切换精灵帧）

#### Scenario: 红色闪烁坦克死亡
- **WHEN** bonus=true 的敌人被玩家子弹击中死亡时
- **THEN** 在该位置生成一个随机道具
- **AND** 不使用随机概率决定是否掉落

#### Scenario: 普通坦克死亡掉落
- **WHEN** bonus=false 的敌人被玩家子弹击中死亡时
- **THEN** 有5%概率掉落随机道具
- **AND** 95%概率不掉落

### Requirement: 敌人类型常量

系统 SHALL 定义原版FC敌人类型常量。

```javascript
const E_LIGHT = 0;    // 灰色 - HP:1 速度:1.5
const E_SPEED = 1;   // 天蓝色 - HP:1 速度:2.5
const E_MEDIUM = 2;  // 绿色 - HP:2 速度:1.5
const E_HEAVY = 3;   // 深蓝 - HP:3 速度:1.0
const E_RED = 4;     // 红色 - HP:1 速度:1.5 (必定掉落道具)
```

### Requirement: 敌人队列定义

```javascript
const ENEMY_QUEUE = [
    E_LIGHT, E_SPEED, E_MEDIUM, E_RED, E_HEAVY,   // 1-5
    E_LIGHT, E_SPEED, E_LIGHT, E_MEDIUM, E_RED,    // 6-10
    E_SPEED, E_HEAVY, E_MEDIUM, E_LIGHT, E_RED,    // 11-15
    E_SPEED, E_LIGHT, E_MEDIUM, E_RED, E_HEAVY     // 16-20
];

const BONUS_TANKS = [3, 10, 17];  // 索引从1计算
```