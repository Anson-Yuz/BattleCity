# Battle City OpenSpec 环境清单

## 文档结构

```
docs/
├── SPEC.md               # 项目总览 (作业评分标准)
├── SPEC.detailed.md      # 详细技术规格 (像素级原版数据) [232行]
├── SPEC.verification.md  # 功能验收标准 (63个可测试检查点) [287行]
├── UI.verification.md    # UI验收文档MD版 [320行]
├── UI.verification.html  # UI验收HTML交互版 [48KB]
├── DIFF.comparison.md    # 原版vs当前差异分析 [新]
└── OpenSpec.manifest.md # 环境清单与模块状态 [98行]

根目录:
├── CHANGELOG.md          # 变更日志 [74行]
└── CONTRIBUTING.md       # 贡献指南 [209行]
```

**总计**: 9个文档，~2000行

---

## 代码模块清单

| 模块 | 文件 | 状态 | 说明 |
|------|------|------|------|
| 游戏主类 | `src/game/Game.js` | ✅ 活跃 | 唯一入口，~1200行 |
| 音效管理 | `src/game/SoundManager.js` | ✅ 活跃 | Web Audio API |
| 输入处理 | `src/input/InputHandler.js` | ✅ 活跃 | 键盘事件 |
| 渲染器 | `src/renderer/Renderer.js` | ✅ 活跃 | Canvas绑定 |
| 精灵管理 | `src/renderer/SpriteManager.js` | ✅ 活跃 | Sprite加载 |

---

## 已清理的孤岛文件

以下文件已在 cb16ab0 清理中删除：
- `src/game/Tank.js` - 逻辑已在Game.js内联
- `src/game/EnemyTank.js` - 逻辑已在Game.js内联
- `src/game/Bullet.js` - 使用手写数组替代
- `src/game/Level.js` - 关卡定义在Game.js中

---

## 环境健康度评分

| 检查项 | 状态 | 评分 |
|--------|------|------|
| 文件结构清晰 | ✅ | 10/10 |
| 无孤岛代码 | ✅ | 10/10 |
| 文档完整 | ✅ | 10/10 |
| Git commit规范 | ✅ | 9/10 |
| 无重复定义 | ✅ | 10/10 |

**总分**: 49/50 → **健康** ✅

---

## 待修复项 (按SPEC.detailed.md §12)

| # | 问题 | 优先级 | 状态 |
|---|------|--------|------|
| 1-8 | 高优先级项已全部修复 | **高** | ✅ |
| 9 | UI视觉效果升级 | **高** | ✅ 已完成 |
| 10 | 敌人AI玩家追踪逻辑 | **中** | ⏳ 待实现 |
| 11 | 冰面滑行效果 | **低** | ⏳ 待实现 |
| 12 | HUD精确布局(Y=8-23) | **低** | ⏳ 待实现 |

## UI升级任务清单 (按SPEC.detailed.md §11)

| 任务 | 规格位置 | 状态 |
|------|----------|------|
| 砖墙真实感渲染 | §11.2 T_BRICK | ✅ 已完成 |
| 钢铁墙金属质感 | §11.2 T_STEEL | ✅ 已完成 |
| 水面波浪动画 | §11.2 T_WATER | ✅ 已完成 |
| 森林草叶动画 | §11.2 T_FOREST | ✅ 已完成 |
| 冰面裂纹动画 | §11.2 T_ICE | ✅ 已完成 |
| 雄鹰基地标志 | §11.3 T_BASE | ✅ 已完成 |
| 子弹发光效果 | §11.4 | ✅ 已完成 |
| 4阶段爆炸动画 | §11.5 | ✅ 已完成 |
| 击中特效动画 | §11.6 | ✅ 已完成 |

## OpenSpec Changes

| Change | 状态 | 说明 |
|--------|------|------|
| `enhance-gameplay-visual-feedback` | ✅ 已完成 | 爆炸效果、击中反馈、边界爆炸、敌人生成AI、标题sprite |
| `enhance-ice-sliding-hud-ai` | 📋 规划中 | 冰面滑行、敌人AI追踪、HUD精确布局、关卡验证 |

### enhance-ice-sliding-hud-ai

**文件位置**: `openspec/changes/enhance-ice-sliding-hud-ai/`

**子目录**:
- `proposal.md` - 变更提案
- `design.md` - 详细设计
- `tasks.md` - 任务清单

**Specs**:
- `openspec/specs/level-system/spec.md` - 关卡系统规格
- `openspec/specs/level-system/level-verification.md` - 关卡元素对照验证

## UI设计规范 (2026-05-07)

### 标题画面规范 (game-ui-elements.html §01)

| 元素 | 规格 | 效果 |
|------|------|------|
| 背景 | 径向渐变 | ellipse at center, #1a1a25 → #0a0a12 |
| 扫描线 | 2px间隔半透明黑色条纹 | rgba(0,0,0,0.1) |
| BATTLE/CITY | 金属立体字 | linear-gradient(180deg, #fff 0%, #c0c0c0 50%, #808080 100%) |
| 1985 | 副标题 | #666, letter-spacing: 12px |
| PRESS SPACE | 闪烁动画 | 1.2s ease-in-out infinite |
| 版权信息 | © BANDAI 1985 | #444 |
| 坦克 | Canvas绘制（非sprite） | 沙漠沙色#c19a6b 玩家 / 红色#FF4444 敌人 |

### 配色系统
| 元素 | 配色 | 色值 | 说明 |
|------|------|------|------|
| 敌方坦克(Light) | 复古灰 | #888888 | 经典FC风格 |
| 敌方坦克(Speed) | 天蓝 | #00BFFF | 原版Speed型 |
| 敌方坦克(Medium) | 草绿 | #32CD32 | 原版Medium型 |
| 敌方坦克(Heavy) | 钴蓝 | #4169E1 | 原版Heavy型 |
| 敌方坦克(Red) | 警示红 | #FF4444 | 必掉道具 |
| 我方坦克 | 沙漠沙色 | #c19a6b | 高对比度辨识 |
| 敌方子弹 | 黄色 | #ffcc00 | 原版配色 |
| 我方子弹 | 亮黄 | #ffff00 | 高亮区分 |

### 地图元素视觉效果
| 元素 | 规格 | 效果 |
|------|------|------|
| 砖墙 | 64×64 canvas | 渐变着色、砖块纹理、高光边缘、风化效果 |
| 钢铁墙 | 64×64 canvas | 4块金属板、铆钉、防滑纹理、渐变光泽 |
| 水面 | 64×64 canvas 动画 | 动态波浪、双层波浪、高光波纹 |
| 森林 | 64×64 canvas 动画 | 3层草叶摆动、地面斑点 |
| 冰面 | 64×64 canvas 动画 | 放射裂纹、高光闪烁、冰蓝渐变 |
| 基地 | 64×64 canvas 动画 | 雄鹰（金色渐变、展翅、鹰眼、喙、徽章） |
| 钢铁基地 | 64×64 canvas | 金属菱形、铆钉、焊接线 |

### 特效动画
| 类型 | 规格 | 效果 |
|------|------|------|
| 子弹 | 50×50 canvas | 发光核心、径向渐变 |
| 爆炸 | 4阶段渐进 | 小白核→黄焰→橙烟→消散 |
| 击中-金属 | 60×60 canvas | 12方向放射火花 |
| 击中-裂纹 | 60×60 canvas | 6方向裂纹+闪光 |
| 击中-碎裂 | 60×60 canvas | 6个碎块飞散 |
| 击中-弹开 | 60×60 canvas | 环形扩散 |

### HUD界面规范 (game-ui-elements.html §02)

**面板布局**: 4个面板并排 - SCORE | HIGH | LV/STAGE | LIVES

**面板样式 (.hud-panel)**:
- 背景: rgba(0,0,0,0.4)
- 边框: 2px solid #333, border-radius: 4px
- 内边距: 15px 20px
- 最小宽度: 120px

**标签样式 (.hud-label)**:
- 字号: 0.6rem
- 颜色: #888
- 字间距: 2px
- 下边距: 8px

**数值样式 (.hud-value)**:
- 字号: 1.5rem
- 字重: 900
- 颜色: #fff
- 文字阴影: 0 2px 4px rgba(0,0,0,0.5)
- 特殊颜色: .score=#ffcc00, .lives=#ff6666, .level=#66ff66

**关卡徽章 (.level-badge)**:
- 背景: linear-gradient(180deg, #2a4a2a 0%, #1a3a1a 100%)
- 边框: 2px solid #4a8a4a, border-radius: 4px
- 内边距: 10px 25px
- 颜色: #8f8 (荧光绿)
- 文字阴影: 0 0 10px rgba(136,255,136,0.5)
- 盒子阴影: 0 0 20px rgba(136,255,136,0.2)

**生命图标**:
- 绘制函数: drawTank(ctx, 10, 10, '#c19a6b', 0, 0, 0.35)
- 颜色: 沙漠沙色 #c19a6b
- 缩放: 0.35倍
- 尺寸: 20×20 canvas

### 游戏状态画面规范 (game-ui-elements.html §03)

| 状态 | 规格 | 效果 |
|------|------|------|
| Countdown | 居中大字 | 缩放+渐变动画 |
| Pause | PAUSE + PRESS P TO RESUME | 半透明遮罩 + 白色文字 |
| Stage Clear | STAGE CLEAR + BONUS | 金色渐变文字 |
| Game Over | GAME OVER + PRESS SPACE | 红色渐变 + 闪烁提示 |

### 道具系统规范 (game-ui-elements.html §04)

| 道具 | 颜色/效果 | 绘制方法 |
|------|------------|----------|
| STAR | #ffcc00 + shadowBlur=8 | 5角星形 |
| BOMB | #333球体 + #ffcc00引信 + #ff6600火花 | 圆形+矩形 |
| CLOCK | #fff圆盘 + #333内圆 + 白时针/分针 | 弧线+直线 |
| HELMET | #ffcc00半圆 + 底部矩形 | 弧线+矩形 |
| SHOVEL | #8b4513柄 + #666铲头 | 矩形 |
| TANK | #32CD32车身 + #228B22履带 | 矩形 |

---

## UI验收状态 (按SPEC.verification.md §11)

| 界面 | 检查项 | 状态 |
|------|--------|------|
| 坦克配色 | 2项 | 📋 待验收 |
| 子弹效果 | 1项 | 📋 待验收 |
| 地图元素 | 5项 | 📋 待验收 |
| 基地标志 | 2项 | 📋 待验收 |
| 爆炸动画 | 1项 | 📋 待验收 |
| 击中特效 | 2项 | 📋 待验收 |
| 道具图标 | 1项 | 📋 待验收 |

**UI检查项总计**: 14项 (新增于2026-05-07)

---

## 规范说明

### 代码规范
- 使用 ES6+ 模块 (`import/export`)
- 每个文件单一职责
- 注释覆盖率 > 15%

### Git 规范
- 提交信息使用 imperative mood
- 每个 commit 单一目的
- 分离代码修改和文档修改

### 文档规范
- SPEC.md: 描述"做什么"
- SPEC.detailed.md: 描述"怎么做"（技术细节）
- SPEC.verification.md: 描述"如何验证"（可测试）