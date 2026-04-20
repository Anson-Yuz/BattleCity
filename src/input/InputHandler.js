/**
 * 输入处理器
 */
export class InputHandler {
    constructor() {
        this.keys = {
            up: false,
            down: false,
            left: false,
            right: false,
            shoot: false
        };
        this.prevShoot = false;

        document.addEventListener('keydown', (e) => this.onKey(e, true));
        document.addEventListener('keyup', (e) => this.onKey(e, false));
    }

    onKey(e, pressed) {
        const k = e.key.toLowerCase();

        switch(k) {
            case 'w': case 'arrowup':
                this.keys.up = pressed;
                e.preventDefault();
                break;
            case 's': case 'arrowdown':
                this.keys.down = pressed;
                e.preventDefault();
                break;
            case 'a': case 'arrowleft':
                this.keys.left = pressed;
                e.preventDefault();
                break;
            case 'd': case 'arrowright':
                this.keys.right = pressed;
                e.preventDefault();
                break;
            case ' ':
                this.keys.shoot = pressed;
                e.preventDefault();
                break;
        }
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
