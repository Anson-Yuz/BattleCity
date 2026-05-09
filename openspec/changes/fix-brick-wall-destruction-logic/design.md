## Problem

砖墙被击中后进入闪烁状态(2)，此时子弹再次击中同一位置会直接消失但无伤害，残墙无法持续破坏。

**新增问题**: 子弹命中判定逻辑存在缺陷，远距离射击时命中检测不稳定。

## Solution

扩展命中检测条件，允许子弹命中闪烁中(2)的子块，使其能正常触发破坏逻辑。

## Decisions

**修改1：hitBrickSubBlock 闪烁状态处理（行1451-1456）**

```javascript
// 修改前
if (brick[subIdx] === 1) {
    brick[subIdx] = 2;
    destroyed = 1;
}

// 修改后
if (brick[subIdx] === 1) {
    brick[subIdx] = 2;
    destroyed = 1;
} else if (brick[subIdx] === 2) {
    // 子块已是闪烁状态，确认破坏（会在下一帧消失）
    destroyed = 1;
}
```

## Risks / Trade-offs

无风险。修改仅扩展命中确认逻辑，不改变现有破坏流程。