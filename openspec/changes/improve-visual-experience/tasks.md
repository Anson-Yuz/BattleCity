## 1. 验证当前状态

- [x] 1.1 检查 src/renderer/SpriteManager.js 中 this.loaded 状态
- [x] 1.2 检查 dist/ 构建产物存在

## 2. 启用精灵渲染

- [x] 2.1 确认 SpriteManager.js 中 this.loaded = true

## 3. 构建单文件捆绑

- [x] 3.1 运行 npx vite build 生成中间产物
- [x] 3.2 使用 esbuild 捆绑为 IIFE 格式
- [x] 3.3 验证 dist/battle-city.js 为单文件无 import

## 4. 验证 file:// 兼容性

- [x] 4.1 双击打开 dist/index.html
- [x] 4.2 确认无 CORS 错误
- [x] 4.3 确认游戏正常运行