# Game Core - Delta Specification

## MODIFIED Requirements

### Requirement: 砖墙逐子块破坏

砖墙被子弹击中时 SHALL 以8×8子块为单位逐个闪烁消失。

#### Scenario: 砖墙单发子弹击中
- **WHEN** 玩家子弹击中完整砖墙（无强化火力）
- **THEN** 子弹接触的8×8子块进入闪烁状态（变白/反色）
- **AND** 闪烁持续1帧
- **AND** 闪烁结束后该子块永久消失
- **AND** 子弹被销毁

#### Scenario: 强化子弹击中砖墙
- **WHEN** 2-3星强化子弹击中完整砖墙
- **THEN** 子弹接触的8×8子块 + 相邻1个子块同时闪烁
- **AND** 两个子块各闪烁1帧后消失
- **AND** 子弹被销毁

#### Scenario: 砖墙逐子块破坏
- **WHEN** 普通子弹（0-1星）击中完整砖墙
- **THEN** 每发子弹摧毁1个子块
- **AND** 完整砖墙需要4发子弹摧毁
- **WHEN** 强化子弹（2-3星）击中砖墙
- **THEN** 每发子弹摧毁2个子块
- **AND** 完整砖墙只需2发子弹摧毁

#### Scenario: 砖墙部分破坏状态渲染
- **WHEN** 砖墙已有部分子块消失
- **THEN** 剩余子块保持完整状态渲染
- **AND** 消失的子块区域透明（可看到背景）
- **AND** 可继续被子弹击中

---

## ORIGINAL Requirement (for reference)

原 spec 中的砖墙需求已在上方更新，实现必须符合更新后的行为。
