/**
 * 输入处理器 - FC手柄逻辑
 */
export class InputHandler {
    constructor() {
        this.keys = { up: false, down: false, left: false, right: false, shoot: false };
        this.prevShoot = false;

        document.addEventListener('keydown', e => {
            const k = e.key.toLowerCase();
            if (k === 'w' || k === 'arrowup') { this.keys.up = true; e.preventDefault(); }
            if (k === 's' || k === 'arrowdown') { this.keys.down = true; e.preventDefault(); }
            if (k === 'a' || k === 'arrowleft') { this.keys.left = true; e.preventDefault(); }
            if (k === 'd' || k === 'arrowright') { this.keys.right = true; e.preventDefault(); }
            if (k === ' ') { this.keys.shoot = true; e.preventDefault(); }
        });

        document.addEventListener('keyup', e => {
            const k = e.key.toLowerCase();
            if (k === 'w' || k === 'arrowup') this.keys.up = false;
            if (k === 's' || k === 'arrowdown') this.keys.down = false;
            if (k === 'a' || k === 'arrowleft') this.keys.left = false;
            if (k === 'd' || k === 'arrowright') this.keys.right = false;
            if (k === ' ') { this.keys.shoot = false; this.prevShoot = false; }
        });
    }

    get() {
        const shoot = this.keys.shoot && !this.prevShoot;
        this.prevShoot = this.keys.shoot;
        return {
            up: this.keys.up,
            down: this.keys.down,
            left: this.keys.left,
            right: this.keys.right,
            shoot: shoot
        };
    }
}
