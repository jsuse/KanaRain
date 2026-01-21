import { Game } from './game.js';
import { VirtualKeyboard } from './keyboard.js';

window.addEventListener('load', () => {
    const canvas = document.getElementById('game-canvas');
    const game = new Game(canvas);
    const virtualKeyboard = new VirtualKeyboard(game);
    game.start();
});
