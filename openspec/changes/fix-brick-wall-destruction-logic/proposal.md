## Problem

砖墙被击中后进入闪烁状态(2)，此时子弹再次击中同一位置会直接消失但无伤害，残墙无法持续破坏。

## Solution

扩展命中检测条件，允许子弹命中闪烁中(2)的子块，使其能正常触发破坏逻辑。

## Artifacts

- [x] design.md
- [ ] specs/**/*.md
- [x] tasks.md
