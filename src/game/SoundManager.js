/**
 * 音效管理器 - FC 1.789773MHz 音频芯片复刻
 */
export class SoundManager {
    constructor() {
        this.ctx = null;
        this.enabled = true;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch(e) {
            this.enabled = false;
        }
    }

    play(freq, duration, type = 'square', vol = 0.1) {
        if (!this.enabled || !this.ctx) return;
        try {
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.value = freq;
            gain.gain.value = vol;
            gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch(e) {}
    }

    playShoot() {
        this.play(600, 0.05, 'square', 0.08);
        setTimeout(() => this.play(400, 0.05, 'square', 0.05), 30);
    }

    playExplosion() {
        if (!this.enabled || !this.ctx) return;
        try {
            const size = this.ctx.sampleRate * 0.3;
            const buf = this.ctx.createBuffer(1, size, this.ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < size; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i/size, 2);
            }
            const src = this.ctx.createBufferSource();
            const gain = this.ctx.createGain();
            src.buffer = buf;
            gain.gain.value = 0.2;
            src.connect(gain);
            gain.connect(this.ctx.destination);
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
