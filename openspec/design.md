# Battle City (1985) 技术设计文档

## Context

本项目使用 JavaScript + HTML5 Canvas 精确复刻 1985 年经典游戏《Battle City》(坦克大战)。技术架构采用模块化设计，将游戏拆分为渲染器(Renderer)、游戏核心(Game)、输入处理(InputHandler)、音频管理(SoundManager)等独立模块。

原版 FC 规格：
- 画布: 256×240 像素
- 网格: 13×13 格，每格 16×16 像素
- 帧率: 60fps
- 敌人类型: E_LIGHT/E_SPEED/E_MEDIUM/E_HEAVY/E_RED (5种)

## Goals / Non-Goals

**Goals:**
- 精确复刻原版 FC 游戏玩法和视觉效果
- 实现规格驱动开发(OpenSpec)，所有功能先有规格后实现
- 支持 3 个关卡，完整道具系统
- 精确还原 FC 2A03 音频芯片音效

**Non-Goals:**
- 不支持多人联机
- 不实现自定义关卡编辑器
- 不使用 WebGL，保持纯 Canvas 2D

## Decisions

### 模块架构

```
src/
├── main.js           # 入口，初始化各模块
├── game/Game.js      # 核心：状态机、地图数据、敌人AI、碰撞检测
├── renderer/         # 渲染相关
│   ├── Renderer.js   # 主渲染器
│   └── SpriteManager.js # 精灵图加载与绘制
├── input/InputHandler.js # WASD/方向键/空格输入
└── game/SoundManager.js  # FC音频芯片复刻
```

**为什么：** 模块化设计便于维护和测试，Game.js 作为核心处理所有游戏逻辑，Renderer 转发渲染请求。

### 碰撞检测

子弹使用 4×4 碰撞箱，坦克使用 12×12 碰撞箱（四周各缩进2px）。砖墙由4个 8×8 子块组成，支持逐块破坏。

**为什么：** 符合原版 FC 精确碰撞规格，同时保持代码简洁。

### 精灵图策略

当前使用纯色矩形 fallback，SpriteManager 存在但未启用（loaded=false）。

**替代方案：** 像素精灵图加载需要额外资源，可作为视觉增强后续添加。

## Risks / Trade-offs

1. **无真实像素精灵图** - 当前使用纯色矩形，视觉效果与原版有差距
2. **音频依赖 Web Audio API** - 部分浏览器可能有兼容性问题

## Open Questions

1. 是否需要添加像素精灵图资源？
2. 是否实现关卡编辑器？