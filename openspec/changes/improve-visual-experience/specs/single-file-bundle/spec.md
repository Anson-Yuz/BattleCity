# Single File Bundle - Specification

## ADDED Requirements

### Requirement: file://协议兼容

游戏 SHALL 可通过双击直接打开，无需HTTP服务器。

#### Scenario: 双击打开
- **WHEN** 用户双击 dist/index.html
- **THEN** 游戏在浏览器中正常运行
- **AND** 不出现 CORS 错误
- **AND** 所有功能正常工作

### Requirement: IIFE捆绑格式

游戏 SHALL 使用IIFE（立即调用函数表达式）格式捆绑所有JavaScript代码。

#### Scenario: 捆绑格式
- **WHEN** 构建完成后
- **THEN** dist/battle-city.js 是单个IIFE文件
- **AND** 包含所有游戏代码（无外部依赖）
- **AND** 可直接在浏览器script标签中运行

### Requirement: 内联favicon

游戏 SHALL 使用data URI内联favicon避免404错误。

#### Scenario: favicon加载
- **WHEN** 浏览器请求favicon
- **THEN** 使用 data:image/svg+xml,data:, 空白data URI
- **AND** 不产生404网络请求