# Project Overview - Battle City 2.0

## 项目信息

| 项目 | 内容 |
|------|------|
| 名称 | Battle City 2.0 |
| 类型 | HTML5游戏复刻 |
| 原版 | Battle City (1985) by Namco |
| 技术栈 | JavaScript + Canvas |
| 开发范式 | OpenSpec 规格驱动 |

## 项目结构

```
BattleCity2.0/
├── src/
│   ├── main.js           # 入口文件
│   ├── game/
│   │   └── Game.js       # 主游戏逻辑
│   ├── renderer/
│   │   └── SpriteManager.js  # 精灵管理
│   ├── input/
│   │   └── InputManager.js   # 输入管理
│   └── assets/           # 精灵图素材
│       ├── Tanks.png     # 坦克精灵
│       ├── Miscellaneous.png  # 地形/道具
│       ├── Ground.png    # 地面
│       ├── Bullet.png    # 子弹
│       └── General-Sprites.png # 通用精灵
├── dist/                 # 构建产物
├── tests/                # 测试文件
├── openspec/             # 规格文档
│   ├── specs/           # 主规格
│   │   └── game-core/
│   ├── changes/          # 变更记录
│   └── agents/           # AI协作指令
└── *.html                # Demo页面
```

## 已实现功能

### 核心游戏机制
- [x] 256x240像素分辨率
- [x] 16x16瓦片系统
- [x] 3个关卡（20/30/40敌人）
- [x] 4种敌方坦克类型
- [x] 6种道具系统
- [x] 子弹碰撞系统（4x4碰撞箱）
- [x] AABB坦克碰撞检测
- [x] 冰面滑动物理

### 视觉效果
- [x] 霓虹灯发光风格
- [x] 子弹拖尾效果
- [x] 爆炸动画
- [x] HUD显示（分数、敌人剩余、生命）

### 音效系统
- [x] 13种音效
- [x] 3种BGM循环
- [x] Web Audio API实现

### 系统功能
- [x] 本地存档（最高分、关卡进度）
- [x] 暂停/继续
- [x] 游戏结束/重新开始

## 技术规格

### 画布设置
```javascript
Canvas: 256 x 240 pixels
Tile: 16 x 16 pixels
Grid: 13 x 13 tiles (208 x 208 play area)
HUD: 16px top area
```

### 游戏参数
```javascript
Player speed: 2px/frame
Enemy speed: 1.0-2.0px/frame (varies by type)
Bullet speed: 2-3px/frame
Fire rate: 20-30 frames between shots
```

### 碰撞检测
- 坦克：14x14px AABB
- 子弹：4x4px AABB
- 地图：16x16 tile-based

## 待实现功能

1. **精灵图渲染** - 当前使用fallback矩形，需启用真实PNG
2. **像素完美渲染** - 确保integer倍缩放
3. **敌人生成预检** - 防止出生在砖墙内

## 已知问题

1. 精灵图加载被禁用（SpriteManager.this.loaded = false）
2. 敌人生成可能卡在砖墙中
3. 子弹击中边界无火花效果

## 参考资源

- 原版FC Battle City (1985)
- Namco官方文档
- 玩家社区参考实现