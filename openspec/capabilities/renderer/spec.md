# Renderer - Visual System Specification

## Purpose

定义Battle City 2.0渲染系统，像素级精确匹配FC Battle City视觉风格。

## Reference

- 精灵素材：`src/assets/Tanks.png`, `src/assets/Miscellaneous.png`, `src/assets/Ground.png`, `src/assets/Bullet.png`, `src/assets/General-Sprites.png`
- 切割后精灵：`src/assets/sprites/*.png` (102个PNG)
- 渲染实现：`src/renderer/SpriteManager.js`

---

## Requirements

### Requirement: 精灵图渲染

游戏 SHALL 使用PNG精灵图渲染所有游戏元素。

#### Scenario: 精灵加载成功
- **WHEN** 游戏启动且精灵图存在于 src/assets/
- **THEN** SpriteManager 加载所有 PNG 文件
- **AND** this.loaded = true 启用精灵渲染

#### Scenario: 回退渲染
- **WHEN** 精灵加载失败或 this.loaded = false
- **THEN** 使用纯色矩形 fallback 渲染
- **AND** 游戏继续正常运行

### Requirement: 坦克精灵布局

坦克精灵 SHALL 来自 Tanks.png (1024x512)，每坦克32x32排列。

#### Scenario: 玩家坦克
- **WHEN** 绘制玩家坦克
- **THEN** 使用 Miscellaneous.png 行0
- **AND** 4方向: 左=0, 上=1, 右=2, 下=3

#### Scenario: 敌人坦克
- **WHEN** 绘制敌人坦克
- **THEN** 使用 Miscellaneous.png 行1-4
- **AND** 行1=Light灰, 行2=Speed蓝, 行3=Medium绿, 行4=Heavy深蓝

### Requirement: 地形精灵布局

地形精灵 SHALL 来自 Miscellaneous.png (256x439, 16x16每格)。

#### Scenario: 地形瓦片布局
- **WHEN** 绘制地形瓦片
- **THEN** 砖墙在行14列0
- **AND** 钢铁在行14列1
- **AND** 水在行14-15列2
- **AND** 森林在行14列3
- **AND** 冰在行14列4
- **AND** 基地在行14列5-6

### Requirement: HUD布局

HUD SHALL 占用顶部16px显示分数和生命。

#### Scenario: HUD显示（per original-comparison.md）
- **WHEN** 游戏渲染HUD时
- **THEN** 第1行Y=0-7: "SCORE 0 HI 2000 ROUND 1"
- **AND** 第2行Y=8-15: "TANKS ■■■" (坦克图标表示生命，每个图标8x5px)
- **AND** 使用8px像素字体

### Requirement: 整数倍缩放

游戏 SHALL 使用整数倍缩放保持像素完美。

#### Scenario: 窗口适配
- **WHEN** 窗口大小变化
- **THEN** 计算 scaleX = floor(窗口宽度 / 256)
- **AND** 计算 scaleY = floor(窗口高度 / 240)
- **AND** scale = max(1, min(scaleX, scaleY))
- **AND** 画布显示大小 = 游戏大小 × scale

### Requirement: 抗锯齿保持

游戏 SHALL 保持像素风格，CSS禁用抗锯齿。

#### Scenario: CSS渲染设置
- **WHEN** 浏览器渲染画布
- **THEN** image-rendering = pixelated
- **AND** image-rendering = crisp-edges
- **AND** 不进行平滑缩放

### Requirement: HUD 四面板布局

游戏 HUD SHALL 使用四个独立面板水平排列显示游戏信息。

#### Scenario: 面板布局结构
- **WHEN** 游戏渲染 HUD 时
- **THEN** 四个面板从左到右排列：SCORE | HIGH | LV | LIVES
- **AND** 面板之间保持 30px 间距

### Requirement: 面板样式

每个 HUD 面板 SHALL 使用战术风格样式。

#### Scenario: 面板视觉规格
- **WHEN** 渲染面板时
- **THEN** 背景使用 `rgba(0,0,0,0.4)` 半透明黑色
- **AND** 边框使用 2px solid #333
- **AND** 圆角使用 4px
- **AND** 内边距使用 15px 20px
- **AND** 最小宽度 120px

### Requirement: SCORE 面板

SCORE 面板 SHALL 显示当前分数。

#### Scenario: 分数显示
- **WHEN** 渲染分数时
- **THEN** 标签显示 "SCORE"
- **AND** 数字颜色为 #ffcc00 (金色)
- **AND** 字体大小 1.5rem
- **AND** 字体加粗 900
- **AND** 使用 tabular-nums 等宽数字

### Requirement: HIGH 面板

HIGH 面板 SHALL 显示最高分。

#### Scenario: 最高分显示
- **WHEN** 渲染最高分时
- **THEN** 标签显示 "HIGH"
- **AND** 数字颜色为 #fff (白色)
- **AND** 字体大小 1.5rem
- **AND** 字体加粗 900

### Requirement: LV 面板

LV 面板 SHALL 使用军旅风格徽章显示关卡。

#### Scenario: 关卡徽章样式
- **WHEN** 渲染关卡时
- **THEN** 标签显示 "LV"
- **AND** 徽章背景使用线性渐变 #2a4a2a → #1a3a1a
- **AND** 边框使用 2px solid #4a8a4a
- **AND** 文字颜色为 #8f8 (浅绿)
- **AND** 文字发光效果 text-shadow: 0 0 10px rgba(136,255,136,0.5)
- **AND** 显示格式 "STAGE X"

### Requirement: LIVES 面板

LIVES 面板 SHALL 使用坦克图标显示剩余生命。

#### Scenario: 生命图标显示
- **WHEN** 渲染生命值时
- **THEN** 标签显示 "LIVES"
- **AND** 每个生命显示一个坦克小图标
- **AND** 图标之间保持 8px 间距
- **AND** 坦克颜色为 #c19a6b (土黄色)

### Requirement: Countdown 倒计时画面

倒计时画面 SHALL 在游戏开始前显示，给玩家准备时间。

#### Scenario: Countdown 渲染
- **WHEN** 游戏状态为 ROUND_START 时
- **THEN** 显示居中大号数字（3/2/1）
- **AND** 数字使用 8rem 字体，加粗 900
- **AND** 颜色使用白色 #fff
- **AND** 文字阴影使用 `0 0 40px rgba(255,255,255,0.5), 0 0 80px rgba(255,200,0,0.3)`
- **AND** 动画效果：scale(1) → scale(1.1)，opacity 1 → 0.8 脉冲
- **AND** 背景使用径向渐变 #1a1a25 → #0a0a12
- **AND** 底部显示 "GET READY" 标签，0.8rem，#666，letter-spacing 4px

### Requirement: Pause 暂停画面

暂停画面 SHALL 在玩家按下 P 键时显示。

#### Scenario: Pause 渲染
- **WHEN** 游戏状态为 PAUSED 时
- **THEN** 显示居中 "PAUSE" 文字
- **AND** 文字使用 3rem 字体，加粗 900，letter-spacing 15px
- **AND** 颜色使用白色 #fff
- **AND** 文字阴影使用 `0 0 30px rgba(255,255,255,0.5)`
- **AND** 动画效果：opacity 1 → 0.5 闪烁，1.5s 周期
- **AND** 背景使用径向渐变 rgba(20,20,30,0.95) → rgba(10,10,15,0.98)
- **AND** 底部显示 "PRESS P TO RESUME" 提示，0.7rem，#555

### Requirement: Stage Clear 通关画面

通关画面 SHALL 在玩家清除所有敌人后显示。

#### Scenario: Stage Clear 渲染
- **WHEN** 游戏状态为 STAGE_CLEAR 时
- **AND** 显示居中 "STAGE CLEAR" 文字
- **THEN** 文字使用 2.5rem 字体，加粗 900，letter-spacing 8px
- **AND** 样式使用绿色渐变背景文字：linear-gradient #8f8 → #4a6a4a
- **AND** 发光效果：filter drop-shadow 20px → 40px 脉动
- **AND** 动画效果：发光强度 1.5s 周期变化
- **AND** 背景使用径向渐变 #1a251a → #0a150a
- **AND** Bonus 显示 "+1000" 文字，1.2rem，#ffcc00，letter-spacing 2px

### Requirement: Game Over 游戏结束画面

游戏结束画面 SHALL 在玩家失败时显示。

#### Scenario: Game Over 渲染
- **WHEN** 游戏状态为 GAME_OVER 时
- **THEN** 显示居中 "GAME OVER" 文字
- **AND** 文字使用 3rem 字体，加粗 900，letter-spacing 10px
- **AND** 颜色使用红色 #f66
- **AND** 文字阴影使用 `0 0 30px rgba(255,100,100,0.6), 0 0 60px rgba(255,50,50,0.3)`
- **AND** 动画效果：opacity 闪烁（0%-90% 显示，92%-98% 变暗 0.8）
- **AND** 背景使用径向渐变 #251a1a → #150a0a
- **AND** 底部显示 "PRESS SPACE TO CONTINUE" 提示，0.7rem，#555

### Requirement: 道具容器规格

所有道具 SHALL 使用统一容器渲染。

#### Scenario: 道具容器
- **WHEN** 渲染任意道具时
- **THEN** 使用 40x40px 画布
- **AND** 容器使用 60x60px 背景 rgba(0,0,0,0.5)
- **AND** 边框使用 2px solid #444
- **AND** 圆角使用 8px
- **AND** 添加光泽扫光动画 (left: -100% → 100%, 3s)

### Requirement: Star (星星) 火力增强

Star SHALL 渲染为金色五角星。

#### Scenario: Star 渲染
- **WHEN** 渲染 Star 道具时
- **THEN** 使用 #ffcc00 填充
- **AND** 添加 shadowColor #ffcc00, shadowBlur 8px
- **AND** 绘制5角星：5个顶点交替半径 14px/6px
- **AND** 中心位于 (20, 20)

### Requirement: Bomb (炸弹) 全屏击杀

Bomb SHALL 渲染为黑色球体 + 火焰。

#### Scenario: Bomb 渲染
- **WHEN** 渲染 Bomb 道具时
- **THEN** 主体使用 #333 填充圆形，半径 12px，中心 (20, 22)
- **AND** 引线使用 #ffcc00，矩形 4x8px，位于 (18, 6)-(22, 14)
- **AND** 火花使用 #ff6600，圆形半径 4px，中心 (20, 6)

### Requirement: Clock (时钟) 暂停敌人

Clock SHALL 渲染为白色表盘。

#### Scenario: Clock 渲染
- **WHEN** 渲染 Clock 道具时
- **THEN** 外圈使用 #fff 填充，圆形半径 13px，中心 (20, 20)
- **AND** 内圈使用 #333 填充，圆形半径 10px
- **AND** 时针使用 #fff，2px 线段，从 (20,20) 到 (20, 13)
- **AND** 分针使用 #fff，2px 线段，从 (20,20) 到 (26, 20)
- **AND** 添加 shadowColor #00d4ff, shadowBlur 8px

### Requirement: Helmet (头盔) 无敌防护

Helmet SHALL 渲染为金色弧形护盾。

#### Scenario: Helmet 渲染
- **WHEN** 渲染 Helmet 道具时
- **THEN** 弧形使用 #ffcc00，从 π 到 0，半径 12px，中心 (20, 22)
- **AND** 底部矩形使用 #ffcc00，宽 24px，高 6px，位置 (8, 22)-(32, 28)
- **AND** 添加 shadowColor #ffcc00, shadowBlur 8px

### Requirement: Shovel (铁锹) 基地护盾

Shovel SHALL 渲染为棕色手柄 + 灰色铲头。

#### Scenario: Shovel 渲染
- **WHEN** 渲染 Shovel 道具时
- **THEN** 手柄使用 #8b4513，矩形 6x20px，位置 (17, 8)-(23, 28)
- **AND** 铲头使用 #666，矩形 20x8px，位置 (10, 26)-(30, 34)
- **AND** 添加 shadowColor #8b4513, shadowBlur 4px

### Requirement: Tank (坦克) 额外生命

Tank SHALL 渲染为绿色小型坦克。

#### Scenario: Tank 渲染
- **WHEN** 渲染 Tank 道具时
- **THEN** 车身使用 #32CD32，矩形 16x12px，位置 (12, 16)-(28, 28)
- **AND** 炮管使用 #32CD32，矩形 4x10px，位置 (18, 8)-(22, 18)
- **AND** 履带使用 #228B22，矩形 4x8px，位置 (10, 18)-(14, 26) 和 (26, 18)-(30, 26)
- **AND** 添加 shadowColor #32CD32, shadowBlur 8px

### Requirement: Brick (砖墙) 渲染

Brick SHALL 渲染为多层砖块纹理。

#### Scenario: Brick 渲染
- **WHEN** 渲染 Brick 地形时
- **THEN** 使用 64x64 画布（4x4 缩放）
- **AND** 底层使用 #5c3a21 填充
- **AND** 砖块使用 30x14px，偏移排列（3行4列）
- **AND** 灰缝使用 #2a1a0f, 2px
- **AND** 每砖块使用线性渐变（上亮下暗）
- **AND** 添加风化效果（随机暗点 20个）

### Requirement: Steel (钢铁墙) 渲染

Steel SHALL 渲染为金属质感板块。

#### Scenario: Steel 渲染
- **WHEN** 渲染 Steel 地形时
- **THEN** 使用 64x64 画布
- **AND** 底层使用 #3a3a3a → #5a5a5a 对角渐变
- **AND** 分4个板块 29x29px，带斜面高光
- **AND** 铆钉使用 #888 圆点（8个，四角+中心）
- **AND** 接缝使用 #222, 2px
- **AND** 防滑纹理使用 #100 半透明方点

### Requirement: Water (水域) 动画

Water SHALL 渲染为动态波浪效果。

#### Scenario: Water 渲染
- **WHEN** 渲染 Water 地形时
- **THEN** 底层使用 #1a5f8a
- **AND** 波浪层1: rgba(30,144,255,0.6) 正弦波形
- **AND** 波浪层2: rgba(0,191,255,0.5) 偏移正弦
- **AND** 高光波纹: #fff, 40% 透明度，4条曲线
- **AND** 动画帧率与游戏同步

### Requirement: Forest (森林) 动画

Forest SHALL 渲染为多层摆动草叶。

#### Scenario: Forest 渲染
- **WHEN** 渲染 Forest 地形时
- **THEN** 底层使用 #0d3d0d
- **AND** 3层草叶使用不同绿色 + 透明度
- **AND** 每层16个草叶，带摆动动画
- **AND** 地面斑点使用 rgba(0,50,0,0.3)

### Requirement: Ice (冰面) 渲染

Ice SHALL 渲染为裂纹冰面效果。

#### Scenario: Ice 渲染
- **WHEN** 渲染 Ice 地形时
- **THEN** 底层使用 #c0e8f8 → #a0d0e0 → #80c0d0 渐变
- **AND** 8条放射状裂纹，白色 50% 透明度
- **AND** 2个椭圆高光斑
- **AND** 闪烁效果：30帧周期内5帧高亮

### Requirement: Base (基地) 渲染

Base SHALL 渲染为金色菱形 + 雄鹰图案。

#### Scenario: Normal Base 渲染
- **WHEN** 渲染普通基地时
- **THEN** 底座使用 #2a2520 → #1a1510 渐变
- **AND** 外框使用 #ffcc00 发光
- **AND** 菱形使用 #ffcc00 → #cc6600 渐变
- **AND** 雄鹰使用 #8B4513 → #2a1a00 渐变
- **AND** 鹰眼使用 #ffff00 高亮
- **AND** 脉冲动画: scale 1 ± 0.15, 0.06 速率

#### Scenario: Steel Base 渲染
- **WHEN** 渲染钢铁基地时
- **THEN** 底座使用 #3a3a40 → #2a2a30 渐变
- **AND** 外框使用 #888 发光
- **AND** 菱形使用 #707070 → #505050 金属渐变
- **AND** 铆钉使用 #888 圆点
- **AND** 焊接线使用 #555 虚线

### Requirement: 统一坦克绘制函数

游戏 SHALL 使用统一的 `drawTank()` 函数绘制所有坦克。

#### Scenario: 绘制基础结构
- **WHEN** 调用 `drawTank(ctx, cx, cy, color, dir, frame, scale)` 时
- **THEN** 使用 `ctx.rotate(dir * Math.PI / 2)` 旋转方向
- **AND** dir=0 为右，dir=1 为上，dir=2 为左，dir=3 为下
- **AND** `trackOffset = (frame % 4) * 2` 用于履带动画

### Requirement: 敌方坦克配色（复古灰）

敌方坦克 SHALL 使用复古灰色系。

#### Scenario: 敌方坦克颜色
- **WHEN** 渲染敌方坦克时
- **THEN** Light: #888888
- **AND** Speed: #666666
- **AND** Medium: #888888 (变体 #666666)
- **AND** Heavy: #666666 (变体 #444444)
- **AND** Red: #888888

### Requirement: 我方坦克配色（沙漠沙色）

我方坦克 SHALL 使用沙漠沙色系。

#### Scenario: 我方坦克颜色
- **WHEN** 渲染我方坦克时
- **THEN** 正常状态: #c19a6b
- **AND** 金色状态: #daa520
- **AND** 深色状态: #8b7355

### Requirement: 履带结构

所有坦克 SHALL 使用相同的履带结构。

#### Scenario: 履带绘制
- **WHEN** 绘制履带时
- **THEN** 左侧履带: `fillRect(-14, -12, 5, 24)`
- **AND** 右侧履带: `fillRect(9, -12, 5, 24)`
- **AND** 履带颜色: `shadeColor(color, -30)`
- **AND** 履带细节点: 5个 `(frame % 4) * 2` 偏移

### Requirement: 车身结构

所有坦克 SHALL 使用相同的车身结构。

#### Scenario: 车身绘制
- **WHEN** 绘制车身时
- **THEN** 车身主体: `fillRect(-9, -9, 18, 18)`
- **AND** 车身顶部阴影: `fillRect(-9, -9, 18, 3)`
- **AND** 车身底部阴影: `fillRect(-9, 6, 18, 3)`
- **AND** 车身高光: `fillRect(-7, -7, 14, 2)`

### Requirement: 炮塔结构

所有坦克 SHALL 使用相同的炮塔结构。

#### Scenario: 炮塔绘制
- **WHEN** 绘制炮塔时
- **THEN** 炮塔底座: `fillRect(-6, -6, 12, 12)`
- **AND** 炮管: `fillRect(-2, -16, 4, 12)`
- **AND** 炮管高光: `fillRect(-2, -16, 4, 2)`
- **AND** 炮塔舱口: `fillRect(-3, -3, 6, 6)`

### Requirement: 击中效果

子弹击中坦克时 SHALL 显示视觉反馈。

#### Scenario: 金属火花效果
- **WHEN** 子弹击中金属时
- **THEN** 显示12条放射状火花
- **AND** 颜色: `rgba(255, 150-250, 0, alpha)`
- **AND** 中心闪光: 8px 白色圆

#### Scenario: 穿甲裂纹效果
- **WHEN** 子弹穿透装甲时
- **THEN** 显示6条辐射裂纹
- **AND** 中心撞击点: 6px 橙色圆

#### Scenario: 击毁爆炸效果
- **WHEN** 坦克被击毁时
- **THEN** 火球半径: progress * 35
- **AND** 8个碎片飞散
- **AND** 径向渐变: 白→橙→红

### Requirement: 爆炸效果

坦克爆炸时 SHALL 显示4阶段渐进式爆炸。

#### Scenario: 经典爆炸
- **WHEN** 经典爆炸效果时
- **THEN** 黄色方块: `fillRect(40-size/2, 40-size/2, size, size)`
- **AND** 橙色边框: `strokeRect(40-size/2-3, 40-size/2-3, size+6, size+6)`
- **AND** 8个碎片飞散

#### Scenario: 重磅爆破
- **WHEN** 重磅爆破效果时
- **THEN** 3层同心圆: 半径 1x/1.4x/1.8x
- **AND** 径向渐变火球

#### Scenario: 闪光冲击
- **WHEN** 闪光冲击效果时
- **THEN** 白色中心: 半径 * 0.5
- **AND** 8条放射线

#### Scenario: 烟雾弥漫
- **WHEN** 烟雾效果时
- **THEN** 5层烟雾球: 15-40px 渐变
- **AND** 向上飘散 + 随机摆动

### Requirement: 子弹基础结构

所有子弹 SHALL 使用统一的基础结构绘制。

#### Scenario: 子弹画布
- **WHEN** 渲染任意子弹时
- **THEN** 使用 50x50px 画布
- **AND** 子弹中心位于 (25, 25)
- **AND** 子弹半径为 5px 实心
- **AND** 光晕半径为 12px 径向渐变

### Requirement: 我方子弹

我方子弹 SHALL 使用黄色发光效果。

#### Scenario: 我方子弹渲染
- **WHEN** 渲染我方子弹时
- **THEN** 颜色使用 #ffff00
- **AND** 光晕使用 #ffff00
- **AND** 径向渐变从 (25,25) 半径0 到半径12
- **AND** 添加 shadowColor #ffff00, shadowBlur 10px
- **AND** 高光使用 #fff，2px 圆，位于 (23, 23)

### Requirement: 敌方子弹

敌方子弹 SHALL 使用金黄色发光效果。

#### Scenario: 敌方子弹渲染
- **WHEN** 渲染敌方子弹时
- **THEN** 颜色使用 #ffcc00
- **AND** 光晕使用 #ffcc00
- **AND** 其他结构同我方子弹

### Requirement: 穿透弹

穿透弹 SHALL 使用青色发光效果。

#### Scenario: 穿透弹渲染
- **WHEN** 渲染穿透弹时
- **THEN** 颜色使用 #00ffff
- **AND** 光晕使用 #00ffff
- **AND** 其他结构同我方子弹

### Requirement: 子弹发光效果

子弹 SHALL 具有发光视觉反馈。

#### Scenario: 发光阴影
- **WHEN** 绘制子弹时
- **THEN** 使用 `shadowBlur = 10`
- **AND** 使用 `shadowColor = glow` (与子弹颜色相同)
- **AND** 关闭阴影: `shadowBlur = 0`

#### Scenario: 高光效果
- **WHEN** 绘制子弹时
- **AND** 全局透明度 0.6
- **AND** 白色 2px 圆偏移 (-2, -2)
- **AND** 恢复全局透明度为 1

---

## 标题画面布局（per original-comparison.md）

```
坦克Y=80 (两个坦克在Y=80)
BATTLE Y=104 (16px金色)
CITY Y=120 (16px金色)
1985 NAMCO Y=140 (8px灰色)
PRESS ENTER Y=152 (10px白色闪烁)
版权 Y=200
```

## 状态遮罩透明度（per original-comparison.md）

| 状态 | 透明度 |
|------|--------|
| ROUND_START | 0.8 |
| PAUSED | 0.5 |
| STAGE_CLEAR | 0.85 |
| GAME_OVER | 0.85 |

---

## Goals

- 像素完美渲染 (256x240)
- 真实FC精灵图加载
- 整数倍缩放无失真

## Non-Goals

- 3D渲染
- 动态分辨率
