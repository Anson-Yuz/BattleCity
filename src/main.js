/**
 * Battle City (1985) - 1:1 原版复刻
 * 主入口
 */
import { Game } from './game/Game.js';
import { Renderer } from './renderer/Renderer.js';
import { InputHandler } from './input/InputHandler.js';
import { SoundManager } from './game/SoundManager.js';

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const renderer = new Renderer(canvas);
    const input = new InputHandler();
    const sound = new SoundManager();
    const game = new Game(canvas, renderer, input, sound);
    game.start();
});
