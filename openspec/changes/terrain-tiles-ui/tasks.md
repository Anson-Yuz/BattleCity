## 1. 更新 OpenSpec 渲染规格

- [ ] 1.1 在 `openspec/capabilities/renderer/spec.md` 添加6种地形规范
- [ ] 1.2 更新 `openspec/manifest.md` 记录变更

## 2. 实现 Brick 砖墙

- [ ] 2.1 在 `Renderer.js` 创建 `renderBrickTile()` 方法
- [ ] 2.2 实现多层砖块纹理和渐变
- [ ] 2.3 实现灰缝和风化效果

## 3. 实现 Steel 钢铁墙

- [ ] 3.1 创建 `renderSteelTile()` 方法
- [ ] 3.2 实现金属板块和铆钉
- [ ] 3.3 实现斜面高光效果

## 4. 实现 Water 水域动画

- [ ] 4.1 创建 `startWaterAnimation()` 方法
- [ ] 4.2 实现双层波浪动画
- [ ] 4.3 实现高光波纹效果

## 5. 实现 Forest 森林动画

- [ ] 5.1 创建 `startForestAnimation()` 方法
- [ ] 5.2 实现多层草叶摆动
- [ ] 5.3 实现地面斑点效果

## 6. 实现 Ice 冰面

- [ ] 6.1 创建 `startIceAnimation()` 方法
- [ ] 6.2 实现裂纹效果
- [ ] 6.3 实现高光闪烁

## 7. 实现 Base 基地

- [ ] 7.1 创建 `drawBase()` 方法（普通/钢铁两种）
- [ ] 7.2 实现金色菱形和雄鹰图案
- [ ] 7.3 实现脉冲动画

## 8. 验证实现

- [ ] 8.1 对比 `game-ui-elements.html` 检查还原度
- [ ] 8.2 测试所有地形显示效果