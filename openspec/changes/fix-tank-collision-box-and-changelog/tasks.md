## 1. 代码修复

- [x] 1.1 修改 Game.js:474 `collidesMap(newX, newY, 12, 12)` → `collidesMap(newX, newY, 14, 14)` (玩家移动)
- [x] 1.2 修改 Game.js:496 `collidesMap(newX, newY, 12, 12)` → `collidesMap(newX, newY, 14, 14)` (玩家新方向)
- [x] 1.3 修改 Game.js:508 `collidesMap(p.x + dx, p.y, 12, 12)` → `collidesMap(p.x + dx, p.y, 14, 14)` (玩家X方向)
- [x] 1.4 修改 Game.js:511 `collidesMap(p.x, p.y + dy, 12, 12)` → `collidesMap(p.x, p.y + dy, 14, 14)` (玩家Y方向)
- [x] 1.5 修改 Game.js:694 `collidesMap(newX, newY, 12, 12)` → `collidesMap(newX, newY, 14, 14)` (敌人移动)

## 2. 角落检测偏移

- [x] 2.1 修改 Game.js:972-975 角落检测偏移从+2改为+1（对应14×14碰撞箱）

## 3. CHANGELOG 更新

- [x] 3.1 更新 CHANGELOG.md 第69行：坦克14×14碰撞箱 ❌→✅
- [x] 3.2 更新 CHANGELOG.md 第73行：水面2帧动画 ❌→✅
- [x] 3.3 更新 CHANGELOG.md 第74行：森林穿透 ❌→✅
- [x] 3.4 更新 CHANGELOG.md 第76行：冰面滑行 ❌→✅

## 4. 验证

- [ ] 4.1 运行 `npm run dev` 启动游戏
- [ ] 4.2 测试冰面滑行功能
- [ ] 4.3 验证坦克间碰撞不重叠
