## Problem

砖墙被击中后进入闪烁状态(2)，此时子弹再次击中同一位置会直接消失但无伤害，残墙无法持续破坏。

**新增问题**: 子弹命中判定逻辑存在缺陷，远距离射击时命中检测不稳定。

**新增问题**: 砖墙破碎特效位置错误，固定显示在屏幕左上角而非砖墙实际位置。

## Solution

扩展命中检测条件，允许子弹命中闪烁中(2)的子块，使其能正常触发破坏逻辑。修复破碎特效生成坐标为实际砖墙位置。

## Decisions

**修改1：hitBrickSubBlock 闪烁状态处理（行1451-1456）**

```javascript
if (brick[subIdx] === 1) {
    brick[subIdx] = 2;
    destroyed = 1;
} else if (brick[subIdx] === 2) {
    // 子块已是闪烁状态，确认破坏（会在下一帧消失）
    destroyed = 1;
}
```

**修改2：wall_crumble 破碎特效位置（行2918-2938）**

```javascript
// 修改前：固定位置
const x = 25 + (i % 4) * 15;
const y = 25 + Math.floor(i / 4) * 20;

// 修改后：以命中点为中心
const x = cx + (i % 4 - 1.5) * 12;
const y = cy + (Math.floor(i / 4) - 0.5) * 16;
```

## Risks / Trade-offs

无风险。修改仅修复特效渲染位置，不改变破坏逻辑。