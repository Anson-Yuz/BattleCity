# Neon Renderer - 霓虹渲染系统规格

## ADDED Requirements

### Requirement: 霓虹矩形绘制

系统 SHALL 提供霓虹风格的矩形绘制功能，包括边框光晕效果。

#### Scenario: 绘制霓虹边框矩形
- **WHEN** 调用 `neonRect(x, y, w, h, color, intensity)`
- **THEN** 绘制带光晕的矩形边框
- **AND** 光晕强度根据 intensity 参数变化（0-1）
- **AND** 颜色使用霓虹配色方案

#### Scenario: 呼吸灯效果
- **WHEN** 调用 `neonRect` 并设置 `breathing: true`
- **THEN** 边框亮度在 0.5-1.0 之间周期性变化
- **AND** 周期为 30 帧（约 0.5 秒）

### Requirement: 霓虹文字绘制

系统 SHALL 提供带发光效果的文字渲染。

#### Scenario: 绘制发光文字
- **WHEN** 调用 `neonText(text, x, y, color, size)`
- **THEN** 文字带有 shadowBlur 光晕效果
- **AND** 可选描边颜色和宽度
- **AND** 支持脉冲闪烁动画

#### Scenario: 扫描线文字效果
- **WHEN** 调用 `neonText` 并设置 `scanline: true`
- **THEN** 文字叠加水平扫描线纹理
- **AND** 扫描线密度为每 2px 一条

### Requirement: 扫描线叠加

系统 SHALL 提供全屏扫描线叠加效果。

#### Scenario: 绘制扫描线背景
- **WHEN** 调用 `drawScanline(intensity)`
- **THEN** 在整个画布上叠加半透明水平线
- **AND** 扫描线颜色为 rgba(0, 0, 0, 0.1)
- **AND** 线间距为 2px

### Requirement: 光晕效果

系统 SHALL 提供通用光晕绘制功能。

#### Scenario: 绘制点光源光晕
- **WHEN** 调用 `drawGlow(x, y, radius, color)`
- **THEN** 以 (x, y) 为圆心绘制径向渐变光晕
- **AND** 光晕颜色渐变从 color 到透明

### Requirement: 霓虹开关

系统 SHALL 提供霓虹效果的总开关。

#### Scenario: 切换霓虹模式
- **WHEN** 设置 `neonEnabled = true`
- **THEN** 所有霓虹效果启用
- **WHEN** 设置 `neonEnabled = false`
- **THEN** 所有渲染使用普通 Canvas 绘制