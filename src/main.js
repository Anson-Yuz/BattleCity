/**
 * Battle City (1985) - 1:1 原版复刻
 * 主入口
 */
import { Game } from './game/Game.js';
import { Renderer } from './renderer/Renderer.js';
import { SpriteManager } from './renderer/SpriteManager.js';
import { InputHandler } from './input/InputHandler.js';
import { SoundManager } from './game/SoundManager.js';

document.addEventListener('DOMContentLoaded', async () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const spriteManager = new SpriteManager(ctx);
    await spriteManager.load();
    const renderer = new Renderer(canvas, spriteManager);
    const input = new InputHandler();
    const sound = new SoundManager();
    const game = new Game(canvas, renderer, input, sound);
    game.start();
});
