## Context

当前游戏构建产物需要HTTP服务器才能运行（ES模块CORS限制），且精灵图渲染被禁用导致视觉效果与原版FC差距较大。

## Goals / Non-Goals

**Goals:**
- 游戏可通过双击直接打开（file://协议兼容）
- 像素级精确的FC风格精灵渲染
- 整数倍缩放保持像素完美

**Non-Goals:**
- 不改变游戏核心逻辑
- 不添加新功能或关卡

## Decisions

### Decision 1: IIFE捆绑格式

**选择：** 使用esbuild将所有模块捆绑为单文件IIFE

**原因：**
- ES模块`import`需要HTTP服务器（CORS限制）
- IIFE直接执行，无模块依赖
- esbuild比rollup/vite更快且更小

**替代方案：**
- Vite lib mode → 仍输出ES模块
- Rollup → 配置复杂

### Decision 2: 精灵渲染启用

**选择：** 修改SpriteManager.js中`this.loaded = true`

**原因：**
- PNG精灵已存在于assets/sprites/
- 当前`this.loaded = false`禁用所有精灵渲染
- 简单一行代码即可启用

### Decision 3: 缩放算法优化

**选择：** 窗口适配使用Math.floor确保整数倍缩放

**原因：**
- `image-rendering: pixelated`需要整数倍才完美
- 向下取整避免超出窗口
- scale=1为最小值

```javascript
const scaleX = Math.floor(windowW / gameW);
const scaleY = Math.floor(windowH / gameH);
const scale = Math.max(1, Math.min(scaleX, scaleY));
```

## Risks / Trade-offs

| 风险 | 影响 | 缓解 |
|------|------|------|
| 精灵图未找到 | fallback渲染仍可用 | assets已复制到dist/ |
| 单文件过大 | 38KB可接受 | 无需进一步压缩 |

## Migration Plan

1. 构建：`npx vite build`
2. 捆绑：`npx esbuild dist/battle-city.js --bundle --outfile=dist/battle-city.js --format=iife --minify`
3. 更新：dist/index.html引用捆绑文件
4. 测试：双击dist/index.html验证