/**
 * Handles keyboard input
 */
export class InputHandler {
    /**
     * @param {import('./game.js').Game} game
     */
    constructor(game) {
        this.game = game;

        window.addEventListener('keydown', (e) => {
            // Handle Spacebar for re-entry
            if (e.code === 'Space') {
                this.game.resetInput();
                return;
            }

            // Handle ESC for pause
            if (e.code === 'Escape') {
                this.game.togglePause();
                return;
            }

            // Only handle letters
            if (e.key.length === 1 && e.key.match(/[a-z]/i)) {
                this.handleKey(e.key.toLowerCase());
            }
        });
    }

    handleKey(key) {
        this.game.processInput(key);
    }
}
