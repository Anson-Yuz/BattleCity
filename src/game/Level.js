/**
 * 关卡数据类
 * 包含3个关卡的地图配置
 */

import { TILE_SIZE } from './Game.js';

// 地图元素类型
const TileType = {
    EMPTY: 0,        // 空地
    BRICK: 1,        // 砖墙 (可破坏)
    STEEL: 2,        // 钢铁墙 (不可破坏)
    WATER: 3,        // 水域 (不可通过)
    GRASS: 4,        // 草地 (可通过)
    BASE: 5,         // 基地
    SPAWN: 6         // 敌人出生点
};

// 关卡地图数据 (13x12 格子)
const LEVEL_MAPS = [
    // 第1关 - 经典布局
    [
        [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
        [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
        [2, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 2],
        [2, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 2],
        [2, 0, 0, 0, 6, 0, 0, 0, 6, 0, 0, 0, 2],
        [2, 0, 1, 0, 0, 0, 5, 0, 0, 0, 1, 0, 2],
        [2, 0, 1, 0, 0, 0, 5, 0, 0, 0, 1, 0, 2],
        [2, 0, 0, 0, 6, 0, 0, 0, 6, 0, 0, 0, 2],
        [2, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 2],
        [2, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 0, 2],
        [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
        [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]
    ],
    // 第2关 - 对称布局
    [
        [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
        [2, 6, 0, 0, 1, 1, 0, 1, 1, 0, 0, 6, 2],
        [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
        [2, 0, 1, 0, 1, 0, 3, 0, 1, 0, 1, 0, 2],
        [2, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 2],
        [2, 1, 1, 0, 1, 0, 5, 0, 1, 0, 1, 1, 2],
        [2, 1, 1, 0, 1, 0, 5, 0, 1, 0, 1, 1, 2],
        [2, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 2],
        [2, 0, 1, 0, 1, 0, 3, 0, 1, 0, 1, 0, 2],
        [2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2],
        [2, 6, 0, 0, 1, 1, 0, 1, 1, 0, 0, 6, 2],
        [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]
    ],
    // 第3关 - 复杂迷宫
    [
        [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2],
        [2, 6, 4, 1, 1, 0, 0, 0, 1, 1, 4, 6, 2],
        [2, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2],
        [2, 1, 0, 2, 1, 0, 1, 0, 1, 2, 0, 1, 2],
        [2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2],
        [2, 6, 0, 1, 0, 5, 5, 5, 0, 1, 0, 6, 2],
        [2, 6, 0, 1, 0, 5, 5, 5, 0, 1, 0, 6, 2],
        [2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2],
        [2, 1, 0, 2, 1, 0, 1, 0, 1, 2, 0, 1, 2],
        [2, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 2],
        [2, 6, 4, 1, 1, 0, 0, 0, 1, 1, 4, 6, 2],
        [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2]
    ]
];

// 玩家初始位置 (第1关)
const PLAYER_START = { x: 6, y: 9 };

// 敌人出生点
const SPAWN_POINTS = [
    { x: 0, y: 0 },
    { x: 12, y: 0 },
    { x: 6, y: 0 }
];

export { TileType, LEVEL_MAPS, PLAYER_START, SPAWN_POINTS };

// 导出关卡数量常量
export const LEVELS = [
    { index: 0, name: 'Level 1', enemies: 20 },
    { index: 1, name: 'Level 2', enemies: 30 },
    { index: 2, name: 'Level 3', enemies: 40 }
];

export class Level {
    /**
     * 构造函数
     * @param {number} levelIndex - 关卡索引 (0-2)
     */
    constructor(levelIndex) {
        this.levelIndex = levelIndex;
        this.mapData = LEVEL_MAPS[levelIndex] || LEVEL_MAPS[0];

        // 地图尺寸
        this.width = 13;
        this.height = 12;

        // 玩家初始位置
        this.playerStart = PLAYER_START;

        // 敌人出生点
        this.spawnPoints = [...SPAWN_POINTS];

        // 基地状态
        this.baseDestroyed = false;
        this.basePosition = { x: 6, y: 5 };

        // 砖墙生命值 (用于可破坏效果)
        this.brickHealth = this.createBrickHealthMap();
    }

    /**
     * 创建砖墙生命值地图
     */
    createBrickHealthMap() {
        const health = [];
        for (let y = 0; y < this.height; y++) {
            health[y] = [];
            for (let x = 0; x < this.width; x++) {
                if (this.mapData[y][x] === TileType.BRICK) {
                    health[y][x] = 1; // 1次射击可摧毁
                } else {
                    health[y][x] = 0;
                }
            }
        }
        return health;
    }

    /**
     * 获取格子类型
     * @param {number} x - X坐标
     * @param {number} y - Y坐标
     */
    getTile(x, y) {
        if (x < 0 || x >= this.width || y < 0 || y >= this.height) {
            return TileType.STEEL; // 边界视为钢铁墙
        }
        return this.mapData[y][x];
    }

    /**
     * 检查坐标是否可碰撞
     * @param {number} x - X坐标 (格子)
     * @param {number} y - Y坐标 (格子)
     */
    isCollidable(x, y) {
        const tile = this.getTile(x, y);
        return tile === TileType.BRICK ||
               tile === TileType.STEEL ||
               tile === TileType.WATER ||
               tile === TileType.BASE;
    }

    /**
     * 检查是否可通行 (坦克)
     * @param {number} x - X坐标 (格子)
     * @param {number} y - Y坐标 (格子)
     */
    isPassable(x, y) {
        const tile = this.getTile(x, y);
        return tile !== TileType.STEEL &&
               tile !== TileType.BRICK &&
               tile !== TileType.WATER &&
               tile !== TileType.BASE;
    }

    /**
     * 获取敌人出生点
     */
    getEnemySpawnPoints() {
        return this.spawnPoints;
    }

    /**
     * 摧毁砖墙
     * @param {number} x - X坐标 (格子)
     * @param {number} y - Y坐标 (格子)
     */
    destroyBrick(x, y) {
        if (this.brickHealth[y] && this.brickHealth[y][x] > 0) {
            this.brickHealth[y][x]--;
            if (this.brickHealth[y][x] <= 0) {
                this.mapData[y][x] = TileType.EMPTY;
            }
        }
    }

    /**
     * 摧毁基地
     */
    destroyBase() {
        this.baseDestroyed = true;
        this.mapData[this.basePosition.y][this.basePosition.x] = TileType.EMPTY;
    }

    /**
     * 获取颜色表示
     * @param {number} tileType - 格子类型
     */
    getTileColor(tileType) {
        switch (tileType) {
            case TileType.BRICK:
                return '#8B4513'; // 棕色
            case TileType.STEEL:
                return '#708090'; // 灰蓝色
            case TileType.WATER:
                return '#1E90FF'; // 蓝色
            case TileType.GRASS:
                return '#228B22'; // 绿色
            case TileType.BASE:
                return '#FFD700'; // 金色
            default:
                return null;
        }
    }
}
