# Auto Test - 自动化游戏测试规格

## ADDED Requirements

### Requirement: 标题画面测试
自动化测试 SHALL 验证标题画面正确显示并可开始游戏。

#### Scenario: 标题画面存在
- **WHEN** 游戏加载完成
- **THEN** 标题画面正确显示
- **AND** 提示按回车开始游戏

#### Scenario: 从标题画面开始游戏
- **WHEN** 在标题画面按回车键
- **THEN** 游戏进入第1关
- **AND** 敌人开始生成

### Requirement: 玩家移动测试
自动化测试 SHALL 验证玩家坦克可以响应 WASD/方向键移动。

#### Scenario: 玩家坦克向上移动
- **WHEN** 玩家按下 W 或方向键上
- **THEN** 坦克向上移动

#### Scenario: 玩家坦克与墙壁碰撞
- **WHEN** 玩家坦克撞到砖墙或钢铁墙
- **THEN** 坦克被阻挡无法穿越

### Requirement: 射击系统测试
自动化测试 SHALL 验证玩家可以发射子弹并摧毁目标。

#### Scenario: 玩家发射子弹
- **WHEN** 玩家按空格键
- **THEN** 子弹从坦克前方生成
- **AND** 子弹向前飞行

#### Scenario: 子弹摧毁砖墙
- **WHEN** 子弹接触砖墙
- **THEN** 砖墙被破坏
- **AND** 子弹消失

#### Scenario: 子弹摧毁敌方坦克
- **WHEN** 子弹接触敌方坦克
- **THEN** 敌方坦克被摧毁
- **AND** 子弹消失

### Requirement: 道具系统测试
自动化测试 SHALL 验证所有6种道具的拾取效果。

#### Scenario: 星星道具效果
- **WHEN** 玩家拾取星星
- **THEN** 火力等级增加

#### Scenario: 头盔道具效果
- **WHEN** 玩家拾取头盔
- **THEN** 玩家在7.5秒内无敌

#### Scenario: 坦克道具效果
- **WHEN** 玩家拾取坦克
- **THEN** 玩家获得+1生命

#### Scenario: 炸弹道具效果
- **WHEN** 玩家拾取炸弹
- **THEN** 所有敌人被消灭

#### Scenario: 时钟道具效果
- **WHEN** 玩家拾取时钟
- **THEN** 敌人冻结10秒

#### Scenario: 铲子道具效果
- **WHEN** 玩家拾取铲子
- **THEN** 基地周围变钢铁墙30秒

### Requirement: 游戏状态转换测试
自动化测试 SHALL 验证游戏状态正确转换。

#### Scenario: 暂停功能
- **WHEN** 游戏中按 P 键
- **THEN** 游戏暂停
- **WHEN** 再次按 P 键
- **THEN** 游戏继续

#### Scenario: 生命归零游戏结束
- **WHEN** 玩家失去所有生命
- **THEN** 显示 GAME_OVER
- **AND** 可返回标题画面

#### Scenario: 关卡完成
- **WHEN** 消灭所有敌人
- **THEN** 显示 STAGE_CLEAR
- **AND** 进入下一关

### Requirement: 敌方AI行为测试
自动化测试 SHALL 验证5种敌方坦克的行为差异。

#### Scenario: 敌方坦克生成
- **WHEN** 关卡开始
- **THEN** 敌人按预定波次生成

#### Scenario: 敌方坦克随机移动
- **WHEN** 敌方坦克存在
- **THEN** 坦克随机选择方向移动

#### Scenario: 敌方坦克射击
- **WHEN** 敌方坦克与玩家同列/同行
- **THEN** 敌方坦克发射子弹

### Requirement: 验收标准
所有测试 SHALL 验证游戏符合 openspec/specs/game-core/spec.md 中定义的行为。

#### Scenario: 分辨率验证
- **WHEN** 游戏渲染
- **THEN** 分辨率为 256x240

#### Scenario: 碰撞系统验证
- **WHEN** 坦克或子弹碰撞
- **THEN** 使用14x14碰撞箱（坦克）或4x4碰撞箱（子弹）