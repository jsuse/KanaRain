export class VirtualKeyboard {
    constructor(game) {
        this.game = game;
        this.container = document.getElementById('virtual-keyboard');
        this.keys = [
            'q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p',
            'a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l',
            'z', 'x', 'c', 'v', 'b', 'n', 'm'
        ];
        this.init();
    }

    init() {
        if (!this.container) return;

        // Create rows for visual layout
        const row1 = this.keys.slice(0, 10);
        const row2 = this.keys.slice(10, 19);
        const row3 = this.keys.slice(19);

        this.createRow(row1);
        this.createRow(row2);
        this.createRow(row3);

        // Add space bar
        const spaceRow = document.createElement('div');
        spaceRow.className = 'keyboard-row';
        const spaceBtn = document.createElement('button');
        spaceBtn.className = 'key space-key';
        spaceBtn.textContent = 'Space';
        spaceBtn.dataset.key = 'Space';
        spaceBtn.addEventListener('mousedown', (e) => {
            e.preventDefault();
            this.handleInput('Space');
        });

        // Touch support
        spaceBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            this.handleInput('Space');
        });

        // Create ESC key
        const escBtn = document.createElement('button');
        escBtn.className = 'key esc-key';
        escBtn.textContent = 'ESC';
        escBtn.dataset.key = 'Escape';

        const escAction = (e) => {
            e.preventDefault();
            this.handleInput('Escape');
        };

        escBtn.addEventListener('mousedown', escAction);
        escBtn.addEventListener('touchstart', escAction);

        spaceRow.appendChild(escBtn);
        spaceRow.appendChild(spaceBtn);
        this.container.appendChild(spaceRow);
    }

    createRow(keys) {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'keyboard-row';

        keys.forEach(key => {
            const btn = document.createElement('button');
            btn.className = 'key';
            btn.textContent = key.toUpperCase();
            btn.dataset.key = key;

            // Mouse interaction
            btn.addEventListener('mousedown', (e) => {
                e.preventDefault();
                this.handleInput(key);
            });

            // Touch interaction
            btn.addEventListener('touchstart', (e) => {
                e.preventDefault();
                this.handleInput(key);
            });

            rowDiv.appendChild(btn);
        });

        this.container.appendChild(rowDiv);
    }

    handleInput(key) {
        if (key === 'Space') {
            this.game.resetInput();
        } else if (key === 'Escape') {
            this.game.togglePause();
        } else {
            this.game.processInput(key);
        }
    }
}
