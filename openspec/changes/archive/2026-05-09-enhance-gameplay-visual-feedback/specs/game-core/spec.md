# Battle City 2.0 核心游戏规格 - 完整修复

## MODIFIED Requirements

### Requirement: 子弹摧毁敌方坦克

**FROM:**
#### Scenario: 子弹摧毁敌方坦克
- **WHEN** 玩家子弹接触敌方坦克碰撞箱
- **THEN** 敌方坦克受伤害（根据HP）
- **AND** 子弹被移除

**TO:**
#### Scenario: 子弹摧毁敌方坦克
- **WHEN** 玩家子弹接触敌方坦克碰撞箱
- **THEN** 敌方坦克受伤害（根据HP）
- **AND** 立即创建 hit 类型小型爆炸
- **AND** 触发轻微屏幕震动 (shakeTimer=4)
- **AND** 播放击中音效
- **AND** 子弹被移除

### Requirement: 子弹碰撞箱

**FROM:**
#### Scenario: 子弹碰撞箱
- **WHEN** 子弹与坦克或地图碰撞
- **THEN** 使用4x4像素碰撞箱进行检测
- **AND** 碰撞箱以子弹中心点为基准

**TO:**
#### Scenario: 子弹碰撞箱
- **WHEN** 子弹与坦克或地图碰撞
- **THEN** 使用 BULLET_SIZE (4x4) 像素碰撞箱进行检测
- **AND** 碰撞箱以子弹中心点为基准
- **AND** 子弹击中边界时产生 boundary 类型爆炸效果

## ADDED Requirements

### Requirement: 子弹击中边界反馈

子弹击中地图边界 SHALL 产生视觉和音效反馈。

#### Scenario: 玩家子弹超出左边界
- **WHEN** 玩家子弹 X < 0
- **THEN** 子弹销毁
- **AND** 在 (0, bulletY) 位置创建 boundary 类型爆炸
- **AND** 播放边界击中音效

#### Scenario: 玩家子弹超出右边界
- **WHEN** 玩家子弹 X > WIDTH
- **THEN** 子弹销毁
- **AND** 在 (WIDTH, bulletY) 位置创建 boundary 类型爆炸
- **AND** 播放边界击中音效

#### Scenario: 玩家子弹超出上边界
- **WHEN** 玩家子弹 Y < HUD_HEIGHT
- **THEN** 子弹销毁
- **AND** 在 (bulletX, HUD_HEIGHT) 位置创建 boundary 类型爆炸
- **AND** 播放边界击中音效

#### Scenario: 玩家子弹超出下边界
- **WHEN** 玩家子弹 Y > HEIGHT
- **THEN** 子弹销毁
- **AND** 在 (bulletX, HEIGHT) 位置创建 boundary 类型爆炸
- **AND** 播放边界击中音效

### Requirement: 敌方子弹击中边界反馈

敌方子弹击中地图边界 SHALL 产生视觉反馈。

#### Scenario: 敌方子弹超出边界
- **WHEN** 敌方子弹超出任何游戏边界
- **THEN** 子弹销毁
- **AND** 在边界位置创建 boundary 类型爆炸

### Requirement: 原版FC常量定义

**缺失的常量定义 SHALL 添加到 Game.js:**

```javascript
// ========== 玩家属性 ==========
const PLAYER_SPEED = 2;           // 玩家移动速度 2px/帧

// ========== 子弹属性 ==========
const PLAYER_BULLET_SPEED = 5;    // 玩家子弹速度 5px/帧
const ENEMY_BULLET_SPEED = 2.5;    // 敌方子弹速度 2.5px/帧
const BULLET_SIZE = 4;             // 子弹尺寸 4x4
const BULLET_DAMAGE = 1;           // 子弹伤害 1

// ========== 坦克属性 ==========
const TANK_SIZE = 16;              // 坦克显示尺寸 16x16
const COLLISION_SIZE = 14;         // 碰撞箱尺寸 14x14
const COLLISION_OFFSET = 1;        // 碰撞箱偏移（从16x16内缩1px）

// ========== 敌方坦克队列 ==========
const ENEMY_QUEUE = [
    E_LIGHT, E_SPEED, E_MEDIUM, E_RED, E_HEAVY,   // 1-5
    E_LIGHT, E_SPEED, E_LIGHT, E_MEDIUM, E_RED,    // 6-10 (第10号为红色)
    E_SPEED, E_HEAVY, E_MEDIUM, E_LIGHT, E_RED,    // 11-15
    E_SPEED, E_LIGHT, E_MEDIUM, E_RED, E_HEAVY     // 16-20 (第17号为红色)
];
const BONUS_TANKS = [3, 10, 17];  // 第3、10、17号敌人必定掉落道具
```

### Requirement: 玩家移动速度

#### Scenario: 玩家坦克移动
- **WHEN** 玩家按下方向键时
- **THEN** 坦克以 PLAYER_SPEED (2px/帧) 移动
- **AND** 不再使用硬编码的速度值

### Requirement: 敌人队列生成

#### Scenario: 按队列顺序生成敌人
- **WHEN** 需要生成新敌人时
- **THEN** 使用 ENEMY_QUEUE[enemiesSpawned] 获取敌人类型
- **AND** enemiesSpawned 累加

#### Scenario: 红色闪烁坦克生成
- **WHEN** enemiesSpawned 为 2、9 或 16 时（第3、10、17号，0索引）
- **THEN** 设置 enemy.bonus = true
- **AND** 该敌人必定掉落道具

### Requirement: 冰面滑动

#### Scenario: 玩家坦克在冰面上
- **WHEN** 玩家坦克当前位置在冰面(T_ICE)上
- **THEN** 坦克保持当前方向滑行
- **AND** 不响应方向键改变方向
- **AND** 直到撞墙或离开冰面才停止

#### Scenario: 敌方坦克在冰面上
- **WHEN** 敌方坦克当前位置在冰面(T_ICE)上
- **THEN** 坦克保持当前方向滑行
- **AND** 不因 moveTimer 超时而换方向
- **AND** 直到撞墙或离开冰面才停止

### Requirement: 关卡地形完整

所有关卡 SHALL 包含所有6种地形类型（空地、砖墙、钢铁、水域、森林、冰面、基地）。

#### Scenario: 第1关地形
- **WHEN** 第1关加载时
- **THEN** 包含砖墙（主要）、钢铁装饰（顶部两侧）、森林（边缘）
- **AND** 不包含水域和冰面

#### Scenario: 第2关地形
- **WHEN** 第2关加载时
- **THEN** 包含砖墙、钢铁框架（边缘）、森林（底部）
- **AND** 不包含水域和冰面

#### Scenario: 第3关地形
- **WHEN** 第3关加载时
- **THEN** 包含砖墙迷宫、钢铁框架（迷宫边缘）、水域通道、森林、冰面
- **AND** 所有6种地形全部出现

### Requirement: 水域动画

#### Scenario: 水域渲染
- **WHEN** 渲染水域瓦片(T_WATER)时
- **THEN** 每15帧切换水1/水2精灵帧
- **AND** 造成波浪动画效果

### Requirement: 钢铁墙不可摧毁

#### Scenario: 子弹击中钢铁墙
- **WHEN** 玩家或敌方子弹击中 T_STEEL 瓦片
- **THEN** 子弹销毁
- **AND** 钢铁墙不受影响
- **AND** 产生小型爆炸效果

### Requirement: 森林遮蔽效果

#### Scenario: 坦克在森林中
- **WHEN** 坦克位于 T_FOREST 瓦片上时
- **THEN** 坦克被森林遮蔽（渲染在森林下方）
- **AND** 子弹可穿透森林

### Requirement: 冰面滑动效果

#### Scenario: 坦克在冰面上移动
- **WHEN** 坦克位于 T_ICE 瓦片上时
- **THEN** 坦克保持当前方向滑行
- **AND** 不响应方向改变直到撞墙或离开冰面
- **AND** 子弹可穿透冰面