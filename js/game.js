import { KANA_DATA } from './data.js';
import { KanaEntity } from './entity.js';
import { InputHandler } from './input.js';

/**
 * Main Game Class
 */
export class Game {
    /**
     * @param {HTMLCanvasElement} canvas
     */
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;

        this.activeKanas = [];
        this.inputBuffer = '';
        this.lastTime = 0;
        this.spawnTimer = 0;
        this.spawnInterval = 2000; // ms

        this.score = 0;
        this.lives = 5;

        this.isGameOver = false;
        this.isPaused = false;

        this.scoreEl = document.getElementById('score');
        this.livesEl = document.getElementById('lives');
        this.gameOverScreen = document.getElementById('game-over-screen');
        this.finalScoreEl = document.getElementById('final-score');
        this.pauseScreen = document.getElementById('pause-screen');
        this.inputPreviewEl = document.getElementById('input-preview');

        // Bind restart
        document.getElementById('restart-btn').addEventListener('click', () => {
            window.location.reload();
        });

        this.inputHandler = new InputHandler(this);

        // Bind loop to maintain 'this' context
        this.loop = this.loop.bind(this);
    }

    start() {
        this.lastTime = performance.now();
        requestAnimationFrame(this.loop);
    }

    /**
     * Main game loop
     * @param {number} timeStamp
     */
    loop(timeStamp) {
        const dt = (timeStamp - this.lastTime) / 1000;
        this.lastTime = timeStamp;

        this.lastTime = timeStamp;

        if (!this.isPaused) {
            this.update(dt);
        }
        this.draw();

        requestAnimationFrame(this.loop);
    }

    /**
     * Update game state
     * @param {number} dt
     */
    update(dt) {
        if (this.isGameOver) return;

        // Spawn logic
        this.spawnTimer += dt * 1000;
        if (this.spawnTimer > this.spawnInterval) {
            this.spawnKana();
            this.spawnTimer = 0;
        }

        // Update entities
        this.activeKanas.forEach(kana => {
            kana.update(dt, this.height);
            if (kana.y > this.height) {
                kana.markedForDeletion = true;
                this.loseLife();
            }
        });

        // Remove entities marked for deletion
        this.activeKanas = this.activeKanas.filter(kana => !kana.markedForDeletion);
    }

    /**
     * Render game state
     */
    draw() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Draw entities
        this.activeKanas.forEach(kana => kana.draw(this.ctx));
    }

    spawnKana() {
        const data = KANA_DATA[Math.floor(Math.random() * KANA_DATA.length)];
        const x = Math.random() * (this.width - 60) + 30; // Random X within bounds
        const speed = 50 + Math.random() * 50; // Random speed

        const kana = new KanaEntity(x, -30, data.char, data.romaji, speed);
        this.activeKanas.push(kana);
    }

    /**
     * Process user input
     * @param {string} key
     */
    processInput(key) {
        if (this.isPaused) return;
        const nextBuffer = this.inputBuffer + key;

        // Find kanas that match the new buffer prefix
        const potentialKanas = this.activeKanas.filter(kana => {
            return kana.romaji.some(r => r.startsWith(nextBuffer));
        });

        if (potentialKanas.length === 0) {
            // No match found, clear buffer (or punish)
            this.inputBuffer = '';
            // TODO: Play error sound
            return;
        }

        this.inputBuffer = nextBuffer;

        // Check for exact match
        // Prioritize Kana closest to bottom (largest Y)
        potentialKanas.sort((a, b) => b.y - a.y);

        let exactMatch = null;
        for (const kana of potentialKanas) {
            if (kana.romaji.includes(this.inputBuffer)) {
                exactMatch = kana;
                break;
            }
        }

        if (exactMatch) {
            exactMatch.markedForDeletion = true;
            this.inputBuffer = '';
            this.increaseScore();

            // Play audio
            const audio = new Audio(`src/Hiragana-voice/${exactMatch.char}.mp3`);
            audio.play().catch(e => console.error("Error playing audio:", e));
        }

        this.inputPreviewEl.innerText = this.inputBuffer;
    }

    /**
     * Resets input buffer (Spacebar behavior)
     */
    resetInput() {
        this.inputBuffer = '';
        this.inputPreviewEl.innerText = this.inputBuffer;
    }

    increaseScore() {
        this.score += 10;
        this.scoreEl.innerText = `Score: ${this.score}`;
        // Increase difficulty slightly
        this.spawnInterval = Math.max(500, this.spawnInterval - 10);
    }

    loseLife() {
        if (this.isGameOver) return;
        this.lives--;
        this.livesEl.innerText = `Lives: ${this.lives}`;
        if (this.lives <= 0) {
            this.gameOver();
        }
    }

    gameOver() {
        this.isGameOver = true;
        this.gameOverScreen.style.display = 'block';
        this.finalScoreEl.innerText = this.score;
    }

    togglePause() {
        if (this.isGameOver) return;
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            this.pauseScreen.style.display = 'block';
        } else {
            this.pauseScreen.style.display = 'none';
            // Reset lastTime to prevent big dt jump
            this.lastTime = performance.now();
        }
    }
}
