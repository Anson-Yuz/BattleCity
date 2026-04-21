/**
 * 音效管理器 - FC 1.789773MHz 音频芯片复刻
 */
export class SoundManager {
    constructor() {
        this.ctx = null;
        this.enabled = true;
    }

    getCtx() {
        if (this.ctx) return this.ctx;
        if (!this.enabled) return null;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch(e) {
            this.enabled = false;
            return null;
        }
        return this.ctx;
    }

    play(freq, duration, type = 'square', vol = 0.1) {
        const ctx = this.getCtx();
        if (!ctx) return;
        try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = type;
            osc.frequency.value = freq;
            gain.gain.value = vol;
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + duration);
        } catch(e) {}
    }

    playShoot() {
        this.play(600, 0.05, 'square', 0.08);
        setTimeout(() => this.play(400, 0.05, 'square', 0.05), 30);
    }

    playExplosion() {
        const ctx = this.getCtx();
        if (!ctx) return;
        try {
            const size = ctx.sampleRate * 0.3;
            const buf = ctx.createBuffer(1, size, ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < size; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i/size, 2);
            }
            const src = ctx.createBufferSource();
            const gain = ctx.createGain();
            src.buffer = buf;
            gain.gain.value = 0.2;
            src.connect(gain);
            gain.connect(ctx.destination);
            src.start();
        } catch(e) {}
    }

    playHit() {
        this.play(150, 0.05, 'triangle', 0.1);
    }

    playStart() {
        [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => this.play(f, 0.1), i * 100));
    }

    playRound() {
        this.play(440, 0.2, 'square', 0.1);
        setTimeout(() => this.play(554, 0.2, 'square', 0.1), 200);
        setTimeout(() => this.play(659, 0.3, 'square', 0.1), 400);
    }

    playClear() {
        [523, 587, 659, 784, 880, 988, 1047].forEach((f, i) => setTimeout(() => this.play(f, 0.15), i * 80));
    }

    playGameOver() {
        [392, 349, 330, 262].forEach((f, i) => setTimeout(() => this.play(f, 0.25, 'sawtooth', 0.08), i * 200));
    }
}
