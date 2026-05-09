# Ice Sliding System Specification

## Purpose

定义冰面滑动系统，实现原版FC中坦克在冰面上保持方向滑行的行为。

---

## ADDED Requirements

### Requirement: 冰面检测

系统 SHALL 提供方法检测指定位置是否为冰面。

#### Scenario: 检测坦克中心所在瓦片
- **WHEN** 需要检测坦克是否在冰面上时
- **THEN** 获取坦克中心点坐标 (x + 8, y + 8)
- **AND** 转换为瓦片坐标 (tx, ty)
- **AND** 检测 map[ty][tx] === T_ICE

```javascript
isOnIce(x, y) {
    const tx = Math.floor((x + 8) / TILE);
    const ty = Math.floor((y + 8) / TILE);
    return this.map[ty] && this.map[ty][tx] === T_ICE;
}
```

### Requirement: 冰面滑行行为

坦克在冰面上 SHALL 保持当前方向滑行，直到撞墙或离开冰面。

#### Scenario: 玩家坦克在冰面上
- **WHEN** 玩家坦克在冰面上时
- **THEN** 保持当前方向不变
- **AND** 持续向该方向移动
- **AND** 不响应方向键改变方向
- **AND** 直到撞墙或离开冰面才停止滑行

#### Scenario: 敌方坦克在冰面上
- **WHEN** 敌方坦克在冰面上时
- **THEN** 保持当前移动方向不变
- **AND** 持续向该方向移动
- **AND** 不因 moveTimer 超时而换方向
- **AND** 直到撞墙或离开冰面才停止滑行

### Requirement: 冰面子弹穿透

子弹 SHALL 穿透冰面，不与冰面瓦片发生碰撞。

#### Scenario: 子弹经过冰面
- **WHEN** 子弹移动到冰面瓦片时
- **THEN** 子弹不销毁
- **AND** 子弹继续穿透前行
- **AND** 子弹可继续击中其他目标

### Requirement: 坦克离开冰面

坦克离开冰面 SHALL 立即恢复正常的方向响应。

#### Scenario: 坦克从冰面滑到普通地面
- **WHEN** 坦克从冰面滑到普通地面时
- **THEN** 方向保持不变
- **AND** 恢复正常方向键响应
- **AND** 不影响当前移动状态