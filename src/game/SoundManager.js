/**
 * 音效管理器 - 8-bit风格音效
 */
export class SoundManager {
    constructor() {
        this.ctx = null;
        this.enabled = true;
        this.init();
    }

    init() {
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch(e) {
            this.enabled = false;
        }
    }

    playTone(freq, duration, type = 'square', volume = 0.1) {
        if (!this.enabled || !this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.value = volume;
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    playShoot() {
        this.playTone(600, 0.05, 'square', 0.08);
        setTimeout(() => this.playTone(400, 0.05, 'square', 0.05), 30);
    }

    playExplosion() {
        if (!this.enabled || !this.ctx) return;

        const bufferSize = this.ctx.sampleRate * 0.2;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);

        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
        }

        const source = this.ctx.createBufferSource();
        const gain = this.ctx.createGain();

        source.buffer = buffer;
        gain.gain.value = 0.2;

        source.connect(gain);
        gain.connect(this.ctx.destination);
        source.start();
    }

    playHit() {
        this.playTone(150, 0.05, 'triangle', 0.1);
    }

    playStart() {
        const notes = [523, 659, 784, 1047];
        notes.forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.1, 'square', 0.08), i * 100);
        });
    }

    playRoundStart() {
        this.playTone(440, 0.2, 'square', 0.1);
        setTimeout(() => this.playTone(554, 0.2, 'square', 0.1), 200);
        setTimeout(() => this.playTone(659, 0.3, 'square', 0.1), 400);
    }

    playStageComplete() {
        const notes = [523, 587, 659, 784, 880, 988, 1047];
        notes.forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.15, 'square', 0.08), i * 80);
        });
    }

    playGameOver() {
        const notes = [392, 349, 330, 262];
        notes.forEach((freq, i) => {
            setTimeout(() => this.playTone(freq, 0.25, 'sawtooth', 0.08), i * 200);
        });
    }
}
