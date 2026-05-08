# Battle City 音频系统规格

## ADDED Requirements

### Requirement: 音效类型

游戏 SHALL 提供8种精确匹配的FC音效。

#### Scenario: 射击音效
- **WHEN** 玩家坦克发射子弹
- **THEN** 播放短促高音射击音效（~0.1秒）

#### Scenario: 爆炸音效
- **WHEN** 坦克被摧毁
- **THEN** 播放爆炸音效（~0.3秒）

#### Scenario: 基地爆炸音效
- **WHEN** 基地被摧毁
- **THEN** 播放特殊基地爆炸音效（~0.5秒）

#### Scenario: 开始音效
- **WHEN** 游戏从TITLE进入PLAYING
- **THEN** 播放游戏开始音效

#### Scenario: 道具获取音效
- **WHEN** 玩家获得道具
- **THEN** 播放道具获取音效（~0.2秒）

### Requirement: 背景音乐

游戏 SHALL 播放循环背景音乐。

#### Scenario: 标题画面音乐
- **WHEN** 游戏显示TITLE画面
- **THEN** 播放标题音乐循环

#### Scenario: 游戏进行音乐
- **WHEN** 游戏进入PLAYING状态
- **THEN** 播放游戏进行音乐循环

### Requirement: 音效触发

所有音效 SHALL 在对应事件发生时刻立即触发。

#### Scenario: 移动时不播放音效
- **WHEN** 坦克移动
- **THEN** 不播放任何移动音效

#### Scenario: 碰撞时不播放音效
- **WHEN** 坦克碰撞墙壁
- **THEN** 不播放碰撞音效
