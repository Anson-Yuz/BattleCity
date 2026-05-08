## Why

当前游戏使用纯色矩形渲染，与原版FC Battle City像素风格差距较大。此外，构建产物无法直接双击打开（file://协议下ES模块存在CORS限制）。

## What Changes

1. **启用精灵图渲染** - SpriteManager已加载PNG但渲染被禁用，需激活真实像素精灵
2. **优化抗锯齿** - 保持`image-rendering: pixelated`确保像素风格不失真
3. **改进缩放算法** - 窗口适配时保持像素完美缩放（整数倍）
4. **单文件打包** - 使用IIFE格式捆绑所有JS，移除ES模块依赖
5. **内联favicon** - 避免404错误

## Capabilities

### New Capabilities
- `sprite-rendering`: 像素级精确的FC风格精灵渲染系统
- `single-file-bundle`: 单HTML+JS文件分发，双击即可运行

### Modified Capabilities
- `renderer`: 从fallback纯色渲染切换到真实PNG精灵渲染

## Impact

- `src/renderer/SpriteManager.js` - 启用`this.loaded = true`
- `dist/battle-city.js` - IIFE格式捆绑包
- `dist/index.html` - 引用单捆绑文件，内联favicon
- `vite.config.js` - 构建配置调整