# Game Core - 实现修正规格

## MODIFIED Requirements

### Requirement: 画布分辨率

用户 SHALL 看到匹配原始 FC PPU 输出的像素级精确 256x240 分辨率。

#### Scenario: 显示匹配原始FC输出
- **WHEN** 游戏渲染到画布
- **THEN** 分辨率恰好是 256x240 像素
- **AND** 瓦片大小是 16x16 像素
- **AND** 游玩区域是 13x13 瓦片 (208x208px)
- **AND** HUD 占用顶部 16px 区域
- **AND** 地图从 Y=16 开始（原版FC精确布局）

### Requirement: 敌方AI行为

敌方坦克 SHALL 展现原版FC的AI行为模式。

#### Scenario: 敌人移动方向选择
- **WHEN** 敌人需要改变方向（每60帧或撞墙）
- **THEN** 80%概率选择朝向玩家方向
- **AND** 20%概率随机选择其他方向

#### Scenario: 敌人撞墙处理
- **WHEN** 敌人撞到障碍物
- **THEN** 立即随机选择其他可通行方向
- **AND** 保持移动直到下次换向周期

### Requirement: 游戏状态显示

游戏 SHALL 以正确的视觉参数显示各状态覆盖层。

#### Scenario: 暂停状态显示
- **WHEN** 玩家按P键暂停游戏
- **THEN** 显示半透明黑色遮罩（透明度0.5）
- **AND** 显示"PAUSED"文字居中

#### Scenario: 游戏结束状态显示
- **WHEN** 玩家生命归零或基地被摧毁
- **THEN** 显示GAME_OVER覆盖层（透明度0.85）
- **AND** 显示最终分数