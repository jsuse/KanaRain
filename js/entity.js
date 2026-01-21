/**
 * Represents a falling Kana character.
 */
export class KanaEntity {
    /**
     * @param {number} x - Initial X position
     * @param {number} y - Initial Y position
     * @param {string} char - The Kana character (e.g., 'あ')
     * @param {string[]} romaji - Array of valid romaji (e.g., ['a'])
     * @param {number} speed - Falling speed (pixels per second)
     */
    constructor(x, y, char, romaji, speed) {
        this.x = x;
        this.y = y;
        this.char = char;
        this.romaji = romaji;
        this.speed = speed;
        this.markedForDeletion = false;
    }

    /**
     * Update the entity's position.
     * @param {number} dt - Delta time in seconds
     * @param {number} canvasHeight - Height of the canvas
     */
    update(dt, canvasHeight) {
        this.y += this.speed * dt;
    }

    /**
     * Draw the entity.
     * @param {CanvasRenderingContext2D} ctx
     */
    draw(ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.font = '30px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.char, this.x, this.y);
    }
}
