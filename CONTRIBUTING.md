# Battle City (1985) 复刻版 - 贡献指南

## 规范概述

本项目使用 **OpenSpec** 方法论管理复刻工作。所有变更必须：

1. **先文档，后代码** - 修改规格文档
2. **验证通过后提交** - 对照 SPEC.verification.md 测试
3. **单一目的 commit** - 每个 commit 只做一件事

---

## 文档体系

| 文档 | 用途 | 更新时机 |
|------|------|----------|
| `SPEC.md` | 项目总览与验收标准 | 大幅改动时 |
| `SPEC.detailed.md` | 像素级技术规格 | 发现原版新细节时 |
| `SPEC.verification.md` | 63个可测试验收点 | 添加新功能时 |
| `OpenSpec.manifest.md` | 模块状态与环境健康度 | 清理时 |
| `CHANGELOG.md` | 变更历史记录 | 每次发布时 |

---

## 开发流程

### 1. 发现问题或需求

```
例: "水面没有动画效果"
```

### 2. 更新规格文档

```markdown
// SPEC.detailed.md 添加:
### 水面动画
- 帧率: 每15帧切换
- 2帧交替 (water1, water2)
- 穿透检测: 子弹可穿过
```

### 3. 实现与验证

```bash
# 启动本地服务器测试
python3 -m http.server 8080

# 验收检查 (对照 SPEC.verification.md)
- [ ] 水面有2帧交替动画
- [ ] 子弹可以穿过水面
- [ ] 坦克无法通过水面
```

### 4. 提交代码

```bash
git add src/game/Game.js docs/SPEC.detailed.md
git commit -m "feat: add 2-frame water animation

- Implement water animation (15-frame interval)
- Bullets now pass through water tiles
- Tank collision blocks water (no change needed)
- Closes #12"
```

---

## 分支策略

```
main          - 稳定版本
├── docs/     - 文档更新
├── fix/      - Bug修复
├── feat/     - 新功能
└── refactor/ - 代码重构
```

**原则**: 
- `main` 永远是可运行的
- 每个 PR 应关联一个规格检查项
- 重构不应改变游戏行为

---

## 代码规范

### 命名

```javascript
// 常量: UPPER_SNAKE_CASE
const TILE_SIZE = 16;
const PLAYER_SPEED = 2;

// 函数: camelCase, 动词前缀
function checkCollision(x, y, map) { }
function spawnEnemy(type, position) { }

// 类/模块: PascalCase
class SpriteManager { }
```

### 注释

- **必须**: 每个函数有 JSDoc 说明参数和返回值
- **必须**: 原版数据引用标注来源
- **禁止**: 无意义的 "TODO: fix later"

```javascript
/**
 * 计算子弹新位置
 * @param {Object} bullet - 子弹对象 {x, y, dir}
 * @param {number} speed - 速度 px/frame
 * @returns {Object} 新位置 {x, y}
 * @see SPEC.detailed.md §3 子弹系统
 */
function updateBulletPosition(bullet, speed) { }
```

---

## 碰撞检测规范

**原版FC**: 坦克显示16×16，实际碰撞14×14（每边1px缓冲）

```javascript
// ❌ 错误: 直接用16×16碰撞
if (x < tank.x + 16 && x + 4 > tank.x) { }

// ✅ 正确: 使用14×14碰撞箱
const COLLISION_OFFSET = 1;
const COLLISION_SIZE = 14;
if (x < tank.x + COLLISION_OFFSET + COLLISION_SIZE) { }
```

---

## 提交信息格式

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 类型

| Type | 用途 | 示例 |
|------|------|------|
| feat | 新功能 | "feat: add helmet powerup" |
| fix | Bug修复 | "fix: correct Speed enemy speed" |
| docs | 文档 | "docs: add water animation spec" |
| refactor | 重构 | "refactor: inline Tank class" |
| test | 测试 | "test: add verification checks" |

### 示例

```bash
git commit -m "fix: correct player spawn Y coordinate

Was at y=11 but FC original is y=12.
Updated PLAYER_SPAWN_Y constant in Game.js.
Closes #8."
```

---

## 代码审查检查清单

PR 必须满足：

- [ ] 代码变更已记录在对应规格文档
- [ ] 验收检查点已通过
- [ ] 无新引入的孤岛文件
- [ ] commit message 清晰描述 "为什么"
- [ ] 测试在本地通过

---

## 急用提示

如果需要紧急修复生产问题：

```bash
# 1. 创建热修复分支
git checkout -b hotfix/urgent-fix

# 2. 修复并测试
# ...

# 3. 合并回main
git checkout main && git merge hotfix/urgent-fix

# 4. 事后补文档
# 更新 CHANGELOG.md
```

---

## 联系方式

- 项目仓库: GitHub
- 问题追踪: Issues
- 讨论: Discussions

---

*本项目遵循语义化版本和 Keep a Changelog 规范。*