# Renderer - 渲染系统

## Purpose

管理游戏画布的渲染逻辑，包括坦克、地形、子弹、特效等所有视觉元素的绘制。

## Requirements

### Requirement: 渲染器 SHALL 支持 Canvas 2D 绘制

使用 HTML5 Canvas 2D context 进行所有绘制操作，图像平滑度关闭以保持像素风格。

### Requirement: 玩家坦克 SHALL 支持四方向绘制

玩家坦克根据方向(dir)绘制不同朝向，炮管指向移动方向。使用纯色矩形或精灵图。

#### Scenario: 玩家坦克朝上
- **GIVEN** 玩家坦克 dir=0 (向上)
- **WHEN** 渲染帧更新
- **THEN** 坦克炮管指向上方，履带动画正常

### Requirement: 敌方坦克 SHALL 支持五种颜色

五种类型：E_LIGHT(灰)、E_SPEED(蓝)、E_MEDIUM(绿)、E_HEAVY(蓝)、E_RED(红-闪烁)。

#### Scenario: 红色敌人触发闪烁
- **GIVEN** 当前敌人为第4/11/18台（红色闪烁状态）
- **WHEN** 每8帧更新
- **THEN** 红色和蓝色交替显示

### Requirement: 地形 SHALL 支持多种材质

砖墙(T_BRICK): 橙棕色，16×16，由4个8×8子块组成，支持逐块破坏
钢铁(T_STEEL): 金属灰色，带高光效果，不可破坏
水域(T_WATER): 蓝色，有动画（帧循环）
森林(T_FOREST): 绿色，子弹可穿透
冰面(T_ICE): 浅蓝色，坦克在其上滑动
基地(T_BASE): 金色/小鸡图标

### Requirement: 子弹 SHALL 带光晕效果

玩家子弹使用青色(#00FFFF)光晕，敌人子弹使用红色光晕。

### Requirement: 击中特效 SHALL 支持多种类型

- boundary: 金属火花，12个粒子向外扩散
- steel_crack: 穿甲裂纹，6条裂纹向外扩展
- tank_hit: 击毁爆炸，径向渐变+碎片
- wall_crumble: 墙体碎片，8个砖块碎片

### Requirement: 坦克 SHALL 有履带动画

履带移动使用 4 帧循环：trackOffset = (frame % 4) * 2

### Requirement: 射击 SHALL 有车身抖动

开火时车身抖动 10 帧，random offset 在 [-2, 2] 范围

## Implementation Notes

当前使用纯色矩形 fallback，SpriteManager 存在但 loaded=false。
建议后续加载真实像素精灵图以提升视觉效果。