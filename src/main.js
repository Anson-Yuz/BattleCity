/**
 * Battle City - 坦克大战
 * 主程序入口
 * 1985年经典游戏AI复刻版
 */

// 导入游戏模块
import { Game } from './game/Game.js';
import { Renderer } from './renderer/Renderer.js';
import { InputHandler } from './input/InputHandler.js';

// 等待DOM加载完成
document.addEventListener('DOMContentLoaded', () => {
    // 获取画布元素
    const canvas = document.getElementById('gameCanvas');

    // 初始化渲染器
    const renderer = new Renderer(canvas);

    // 初始化输入处理器
    const inputHandler = new InputHandler();

    // 初始化游戏实例
    const game = new Game(canvas, renderer, inputHandler);

    // 启动游戏
    game.start();

    // 输出启动信息
    console.log('Battle City 已启动!');
    console.log('操作说明: WASD/方向键移动, 空格射击, P暂停, R重新开始');
});
