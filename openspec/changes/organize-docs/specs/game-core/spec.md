# Battle City 2.0 核心游戏规格（Delta）

## ADDED Purpose

本文档是 organize-docs 变更的产物，定义了 Battle City (1985) JavaScript/Canvas 复刻版的核心游戏机制。

## ADDED Requirements

### Requirement: 画布分辨率

用户 SHALL 看到匹配原始 FC PPU 输出的像素级精确 256x240 分辨率。

#### Scenario: 显示匹配原始FC输出
- **WHEN** 游戏渲染到画布
- **THEN** 分辨率恰好是 256x240 像素
- **AND** 瓦片大小是 16x16 像素
- **AND** 游玩区域是 13x13 瓦片 (208x208px)
- **AND** HUD 占用顶部 32px 区域

### Requirement: 坦克移动

玩家 SHALL 使用 WASD/方向键控制坦克移动，各坦克类型保持一致的速度。

#### Scenario: 玩家使用键盘移动
- **WHEN** 玩家按下 W/方向键上
- **THEN** 坦克以 2px/帧向上移动
- **WHEN** 玩家按下 S/方向键下
- **THEN** 坦克以 2px/帧向下移动
- **WHEN** 玩家按下 A/方向键左
- **THEN** 坦克以 2px/帧向左移动
- **WHEN** 玩家按下 D/方向键右
- **THEN** 坦克以 2px/帧向右移动

#### Scenario: 坦克与墙壁碰撞
- **WHEN** 坦克试图进入砖块或钢铁瓦片
- **THEN** 坦克移动被阻挡
- **AND** 坦克保持在当前位置

### Requirement: 战斗系统

玩家 SHALL 根据子弹和坦克类型发射子弹，摧毁敌人和地形。

#### Scenario: 玩家发射子弹
- **WHEN** 玩家按下空格键
- **THEN** 子弹从坦克前方生成
- **AND** 子弹以 5px/帧向前飞行
- **AND** 子弹冷却开始（0级火力 30 帧）

#### Scenario: 子弹摧毁砖墙
- **WHEN** 玩家子弹接触砖块瓦片
- **THEN** 砖块被摧毁
- **AND** 子弹被移除

#### Scenario: 子弹摧毁敌方坦克
- **WHEN** 玩家子弹接触敌方坦克碰撞箱
- **THEN** 敌方坦克被摧毁
- **AND** 分数增加
- **AND** 子弹被移除

### Requirement: 关卡推进

游戏 SHALL 提供 3 个具有不同难度和独特布局的关卡。

#### Scenario: 游戏从关卡1开始
- **WHEN** 玩家在标题画面按下回车键
- **THEN** 关卡1开始，20个敌人
- **AND** 标准对称布局

#### Scenario: 关卡完成进入下一关
- **WHEN** 关卡内所有敌人被消灭
- **THEN** STAGE_CLEAR 状态显示
- **AND** 倒计时后开始下一关

#### Scenario: 所有关卡完成循环到关卡1
- **WHEN** 关卡3完成
- **THEN** 游戏返回关卡1，难度增加

### Requirement: 道具系统

玩家 SHALL 收集改变游戏玩法的道具（无敌、额外生命等）。

#### Scenario: 玩家收集星星道具
- **WHEN** 玩家坦克接触星星道具
- **THEN** 火力等级增加1（最高3级）
- **AND** 道具消失
- **AND** 效果持续到坦克被摧毁

#### Scenario: 玩家收集头盔道具
- **WHEN** 玩家坦克接触头盔道具
- **THEN** 玩家在 7.5 秒内无敌
- **AND** 所有敌方子弹被弹开

#### Scenario: 玩家收集坦克道具
- **WHEN** 玩家坦克接触坦克道具
- **THEN** 玩家获得 +1 生命
- **AND** 道具消失

### Requirement: 游戏状态

游戏 SHALL 保持正确的状态转换：TITLE → PLAYING → GAME_OVER，并具有暂停能力。

#### Scenario: 生命归零时游戏结束
- **WHEN** 玩家失去最后一条命
- **THEN** GAME_OVER 状态激活
- **AND** 显示分数
- **AND** 按回车键返回 TITLE

#### Scenario: 游戏中暂停切换
- **WHEN** 玩家在 PLAYING 状态按下 P
- **THEN** 游戏暂停
- **AND** 显示 "PAUSED" 文字
- **WHEN** 玩家再次按下 P
- **THEN** 游戏从暂停状态恢复
