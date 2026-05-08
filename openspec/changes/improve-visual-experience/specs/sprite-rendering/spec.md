# Sprite Rendering - Specification

## ADDED Requirements

### Requirement: 像素完美精灵渲染

游戏 SHALL 使用PNG精灵图渲染所有游戏元素，像素级匹配FC Battle City视觉风格。

#### Scenario: 精灵加载成功
- **WHEN** 游戏启动且精灵图存在于 assets/sprites/
- **THEN** SpriteManager 加载所有 PNG 文件
- **AND** this.loaded = true 启用精灵渲染

#### Scenario: 回退渲染
- **WHEN** 精灵加载失败或 this.loaded = false
- **THEN** 使用纯色矩形 fallback 渲染
- **AND** 游戏继续正常运行

### Requirement: 整数倍缩放

游戏 SHALL 使用整数倍缩放保持像素完美，窗口适配时选择最小可用整数倍。

#### Scenario: 窗口适配
- **WHEN** 窗口大小变化
- **THEN** 计算 scaleX = floor(窗口宽度 / 256)
- **AND** 计算 scaleY = floor(窗口高度 / 240)
- **AND** scale = max(1, min(scaleX, scaleY))
- **AND** 画布显示大小 = 游戏大小 × scale

### Requirement: 抗锯齿保持

游戏 SHALL 保持像素风格，禁用抗锯齿插值。

#### Scenario: CSS渲染设置
- **WHEN** 浏览器渲染画布
- **THEN** image-rendering = pixelated (或 crisp-edges)
- **AND** 不进行平滑缩放