# Collision System Delta

## MODIFIED Requirements

### Requirement: 坦克 SHALL 支持 14×14 碰撞箱

玩家和敌人坦克均使用 14×14 像素碰撞箱（坦克范围各向内缩进 1 像素）。

#### Scenario: 坦克碰撞箱计算
- **GIVEN** 坦克位于 (x, y)，尺寸 16×16
- **WHEN** 计算碰撞箱
- **THEN** 碰撞箱范围为 [x+1, x+15] × [y+1, y+15]
