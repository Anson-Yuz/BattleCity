/**
 * 输入处理器类
 * 负责处理玩家键盘输入
 */

export class InputHandler {
    /**
     * 构造函数
     */
    constructor() {
        // 按键状态
        this.keys = {
            up: false,
            down: false,
            left: false,
            right: false,
            shoot: false
        };

        // 射击状态 (按下时触发一次)
        this.shootPressed = false;

        // 绑定事件监听
        this.setupListeners();
    }

    /**
     * 设置事件监听
     */
    setupListeners() {
        document.addEventListener('keydown', (e) => {
            this.handleKeyDown(e);
        });

        document.addEventListener('keyup', (e) => {
            this.handleKeyUp(e.key);
        });
    }

    /**
     * 处理键盘按下
     */
    handleKeyDown(e) {
        const key = e.key.toLowerCase();

        switch (key) {
            case 'w':
            case 'arrowup':
                this.keys.up = true;
                break;
            case 's':
            case 'arrowdown':
                this.keys.down = true;
                break;
            case 'a':
            case 'arrowleft':
                this.keys.left = true;
                break;
            case 'd':
            case 'arrowright':
                this.keys.right = true;
                break;
            case ' ':
                if (!this.shootPressed) {
                    this.keys.shoot = true;
                    this.shootPressed = true;
                }
                e.preventDefault(); // 防止页面滚动
                break;
        }
    }

    /**
     * 处理键盘释放
     */
    handleKeyUp(key) {
        const k = key.toLowerCase();

        switch (k) {
            case 'w':
            case 'arrowup':
                this.keys.up = false;
                break;
            case 's':
            case 'arrowdown':
                this.keys.down = false;
                break;
            case 'a':
            case 'arrowleft':
                this.keys.left = false;
                break;
            case 'd':
            case 'arrowright':
                this.keys.right = false;
                break;
            case ' ':
                this.keys.shoot = false;
                this.shootPressed = false;
                break;
        }
    }

    /**
     * 获取当前输入状态
     */
    getInput() {
        // 射击只触发一次
        const shoot = this.keys.shoot;
        this.keys.shoot = false;

        return {
            up: this.keys.up,
            down: this.keys.down,
            left: this.keys.left,
            right: this.keys.right,
            shoot: shoot
        };
    }

    /**
     * 重置所有输入
     */
    reset() {
        this.keys = {
            up: false,
            down: false,
            left: false,
            right: false,
            shoot: false
        };
        this.shootPressed = false;
    }
}
