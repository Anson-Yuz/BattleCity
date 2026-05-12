/**
 * Battle City (1985) 音效管理器 - FC 2A03 音频芯片精确复刻
 *
 * 原版FC使用2A03处理器，音频硬件包含:
 * - 2个方波通道 (Square Wave)
 * - 1个三角波通道 (Triangle Wave)
 * - 1个噪声通道 (Noise)
 * - 1个DMC样本通道
 *
 * 本复刻使用Web Audio API模拟2A03音频特性
 */

// 2A03方波频率表 (Duty Cycle 12.5%)
const SQ_FREQ_TABLE = [
    0xAC, 0xB8, 0xC5, 0xD2, 0xE0, 0xEC, 0xFC, 0x109,  // C4-B4
    0x117, 0x126, 0x135, 0x145, 0x155, 0x166, 0x178, 0x18B  // C5-B5
];

// 音符频率映射 (Hz)
const NOTES = {
    C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.00, A3: 220.00, B3: 246.94,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
    C6: 1046.50, D6: 1174.66, E6: 1318.51, F6: 1396.91, G6: 1567.98, A6: 1760.00, B6: 1975.53
};

export class SoundManager {
    constructor() {
        this.ctx = null;
        this.enabled = true;
        this.userInteracted = false;  // 跟踪用户交互状态
        this.pendingTitleBgm = false;  // 标记标题BGM是否等待播放
        this.masterVolume = 0.3;
        this.bgmTimer = null;  // BGM循环定时器
        this.bgmPlaying = false;
        this.bgmNodes = [];    // BGM节点引用

        // BGM 旋律数据 - 原版FC Battle City 经典BGM
        // 这是大家熟悉的 "Tank War" 洗脑旋律
        // 格式: [频率, 时长(ms)]
        this.BGM_MELODY = [
            // 第一句 - 经典开场 短-短-短-短-长
            [392.00, 125], [392.00, 125], [392.00, 125], [392.00, 125],  // G4 x4 短音
            [392.00, 250], [440.00, 125], [493.88, 125],                // G4 A4 B4

            // 第二句 - 下行
            [523.25, 125], [493.88, 125], [440.00, 125], [392.00, 125], // C5 B4 A4 G4
            [440.00, 125], [493.88, 125], [523.25, 125], [493.88, 125], // A4 B4 C5 B4

            // 第三句 - 上行变奏
            [587.33, 125], [587.33, 125], [587.33, 125], [587.33, 125],  // D5 x4 短音
            [523.25, 250], [493.88, 125], [440.00, 125],                // C5 B4 A4

            // 第四句 - 回归
            [392.00, 125], [440.00, 125], [493.88, 125], [523.25, 125], // G4 A4 B4 C5
            [493.88, 250], [440.00, 125], [392.00, 125],                // B4 A4 G4

            // 重复变奏
            [392.00, 125], [392.00, 125], [392.00, 125], [392.00, 125],  // G4 x4
            [493.88, 250], [440.00, 125], [392.00, 125],                // B4 A4 G4

            // 下行结束
            [440.00, 125], [493.88, 125], [523.25, 125], [587.33, 125], // A4 B4 C5 D5
            [523.25, 250], [493.88, 250], [440.00, 250], [392.00, 500], // C5 B4 A4 G4 长音结尾
        ];

        // 低音线 - 原版风格
        this.BGM_BASS = [
            [196.00, 500], [196.00, 500],  // G3
            [196.00, 500], [196.00, 500],  // G3
            [220.00, 500], [220.00, 500],  // A3
            [220.00, 500], [220.00, 500],  // A3
            [246.94, 500], [246.94, 500],  // B3
            [246.94, 500], [246.94, 500],  // B3
            [196.00, 500], [196.00, 500],  // G3
            [196.00, 1000],                   // G3
        ];

        // 鼓点节奏 - 原版4/4拍
        this.BGM_DRUM = [
            // KICK on 1, 3  SNARE on 2, 4
            // 格式: [类型, 间隔]  0=KICK, 1=SNARE
            [0, 500], [1, 500], [0, 500], [1, 500],
            [0, 500], [1, 500], [0, 500], [1, 500],
            [0, 500], [1, 500], [0, 500], [1, 500],
            [0, 500], [1, 500], [0, 500], [1, 500],
        ];
    }

    getCtx() {
        if (this.ctx) return this.ctx;
        if (!this.enabled || !this.userInteracted) return null;
        try {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            if (this.ctx.state === 'suspended') {
                this.ctx.resume();
            }
        } catch(e) {
            this.enabled = false;
            return null;
        }
        return this.ctx;
    }

    /**
     * 标记用户已交互，启用音频
     */
    triggerUserInteraction() {
        this.userInteracted = true;
        // 检查是否有待播放的标题BGM
        if (this.pendingTitleBgm) {
            this.pendingTitleBgm = false;
            this.playTitleBgm();
        }
    }

    /**
     * 确保AudioContext已启动 (在用户交互后调用)
     */
    resumeAudio() {
        // 如果还没有ctx且用户已交互，创建ctx
        if (!this.ctx && this.userInteracted) {
            try {
                this.ctx = new (window.AudioContext || window.webkitAudioContext)();
                if (this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }
            } catch(e) {
                this.enabled = false;
                return;
            }
        }
        if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    /**
     * 停止BGM循环
     */
    stopBgm() {
        // 停止所有定时器（处理单timer和对象形式的timer）
        if (this.bgmTimer) {
            if (typeof this.bgmTimer === 'object') {
                // playBgm() 使用对象形式 { melodyTimer, bassTimer, drumTimer }
                if (this.bgmTimer.melodyTimer) clearInterval(this.bgmTimer.melodyTimer);
                if (this.bgmTimer.bassTimer) clearInterval(this.bgmTimer.bassTimer);
                if (this.bgmTimer.drumTimer) clearInterval(this.bgmTimer.drumTimer);
            } else {
                // playTitleBgm() 使用单个timer
                clearInterval(this.bgmTimer);
            }
            this.bgmTimer = null;
        }
        // 停止所有BGM节点
        this.bgmNodes.forEach(node => {
            try {
                if (node.osc) node.osc.stop();
                if (node.gain) node.gain.disconnect();
            } catch(e) {}
        });
        this.bgmNodes = [];
        this.bgmPlaying = false;
    }

    /**
     * 播放8-bit洗脑BGM
     */
    playBgm() {
        if (this.bgmPlaying) return;
        this.stopBgm();
        this.bgmPlaying = true;

        const ctx = this.getCtx();
        if (!ctx) return;

        let melodyIndex = 0;
        let bassIndex = 0;
        let drumIndex = 0;
        let beatCount = 0;

        // 主旋律循环 - 使用triangle更柔和
        const playMelody = () => {
            if (!this.bgmPlaying) return;

            const [freq, duration] = this.BGM_MELODY[melodyIndex];
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc.type = 'triangle';
            osc.frequency.value = freq;

            // 低通滤波减少尖锐高频
            filter.type = 'lowpass';
            filter.frequency.value = 2000;

            const now = ctx.currentTime;
            gain.gain.setValueAtTime(0.15 * this.masterVolume, now);
            gain.gain.setValueAtTime(0.15 * this.masterVolume, now + duration/1000 * 0.8);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration/1000);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + duration/1000);

            this.bgmNodes.push({ osc, gain });

            melodyIndex = (melodyIndex + 1) % this.BGM_MELODY.length;
        };

        // 低音线循环 - 增强低音
        const playBass = () => {
            if (!this.bgmPlaying) return;

            const [freq, duration] = this.BGM_BASS[bassIndex];
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.value = freq;

            const now = ctx.currentTime;
            gain.gain.setValueAtTime(0.25 * this.masterVolume, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration/1000);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + duration/1000);

            this.bgmNodes.push({ osc, gain });

            bassIndex = (bassIndex + 1) % this.BGM_BASS.length;
        };

        // 鼓点循环
        const playDrum = () => {
            if (!this.bgmPlaying) return;

            const drumType = this.BGM_DRUM[drumIndex][0];  // 0=KICK, 1=SNARE
            const now = ctx.currentTime;

            if (drumType === 0) { // KICK
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = 'sine';
                osc.frequency.setValueAtTime(120, now);
                osc.frequency.exponentialRampToValueAtTime(40, now + 0.15);

                gain.gain.setValueAtTime(0.3 * this.masterVolume, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(now);
                osc.stop(now + 0.2);

                this.bgmNodes.push({ osc, gain });
            } else if (drumType === 1) { // SNARE
                // 噪声成分 - 减少高频
                const bufferSize = ctx.sampleRate * 0.2;
                const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
                const data = buffer.getChannelData(0);
                for (let i = 0; i < bufferSize; i++) {
                    data[i] = Math.random() * 2 - 1;
                }

                const noise = ctx.createBufferSource();
                const noiseGain = ctx.createGain();
                const filter = ctx.createBiquadFilter();

                noise.buffer = buffer;
                filter.type = 'lowpass';
                filter.frequency.value = 3000;

                noiseGain.gain.setValueAtTime(0.1 * this.masterVolume, now);
                noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

                noise.connect(filter);
                filter.connect(noiseGain);
                noiseGain.connect(ctx.destination);

                noise.start(now);
                noise.stop(now + 0.15);

                // 中频成分 - 更柔和
                const osc = ctx.createOscillator();
                const oscGain = ctx.createGain();

                osc.type = 'triangle';
                osc.frequency.setValueAtTime(180, now);
                osc.frequency.exponentialRampToValueAtTime(80, now + 0.1);

                oscGain.gain.setValueAtTime(0.15 * this.masterVolume, now);
                oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

                osc.connect(oscGain);
                oscGain.connect(ctx.destination);

                osc.start(now);
                osc.stop(now + 0.15);

                this.bgmNodes.push({ osc: noise, gain: noiseGain }, { osc, gain: oscGain });
            }

            drumIndex = (drumIndex + 1) % this.BGM_DRUM.length;
        };

        // 启动各轨道
        // 旋律: 每125ms一个音 (快速洗脑节奏)
        const melodyTimer = setInterval(() => {
            if (!this.bgmPlaying) {
                clearInterval(melodyTimer);
                return;
            }
            playMelody();
        }, 125);

        // 贝斯: 每500ms一个音
        const bassTimer = setInterval(() => {
            if (!this.bgmPlaying) {
                clearInterval(bassTimer);
                return;
            }
            playBass();
        }, 500);

        // 鼓点: 每500ms
        const drumTimer = setInterval(() => {
            if (!this.bgmPlaying) {
                clearInterval(drumTimer);
                return;
            }
            playDrum();
        }, 500);

        this.bgmTimer = { melodyTimer, bassTimer, drumTimer };
    }

    /**
     * 创建方波振荡器 (模拟2A03通道1/2)
     * 原版FC方波有4种占空比: 12.5%, 25%, 50%, 75%
     */
    createSquareOsc(freq, volume, duration) {
        const ctx = this.getCtx();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'square';
        osc.frequency.value = freq;

        // 原版FC方波有Rapid fade out，使用指数衰减
        const now = ctx.currentTime;
        gain.gain.setValueAtTime(volume * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration);
    }

    /**
     * 创建三角波振荡器 (模拟2A03通道3)
     * 原版FC三角波较柔和，用于低频音效
     */
    createTriangleOsc(freq, volume, duration) {
        const ctx = this.getCtx();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.value = freq;

        const now = ctx.currentTime;
        gain.gain.setValueAtTime(volume * this.masterVolume, now);
        gain.gain.linearRampToValueAtTime(0.001, now + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + duration);
    }

    /**
     * 创建噪声振荡器 (模拟2A03通道4)
     * 用于爆炸、撞击等音效
     */
    createNoise(volume, duration) {
        const ctx = this.getCtx();
        if (!ctx) return;

        const bufferSize = ctx.sampleRate * duration;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);

        // 原版FC噪声是伪随机bit序列
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = ctx.createBufferSource();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        noise.buffer = buffer;
        filter.type = 'lowpass';
        filter.frequency.value = 8000; // 原版FC噪声带宽限制

        const now = ctx.currentTime;
        gain.gain.setValueAtTime(volume * this.masterVolume, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        noise.start(now);
    }

    /**
     * 播放射击音效 (原版FC: 600Hz方波→400Hz方波)
     * 模拟2A03通道1，50ms时长
     */
    playShoot() {
        const ctx = this.getCtx();
        if (!ctx) return;

        // 原版射击: 600Hz持续50ms
        this.createSquareOsc(600, 0.3, 0.05);

        // 原版还有第二段: 400Hz, 30ms延迟
        setTimeout(() => {
            this.createSquareOsc(400, 0.2, 0.03);
        }, 25);
    }

    /**
     * 播放爆炸音效 (原版FC: 噪声+低频衰减)
     * 模拟2A03通道4噪声，持续300ms
     */
    playExplosion() {
        const ctx = this.getCtx();
        if (!ctx) return;

        // 原版爆炸: 低频噪声爆发，频率从200Hz扫到50Hz
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.3);

        gain.gain.setValueAtTime(0.4 * this.masterVolume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);

        // 添加噪声层
        this.createNoise(0.3, 0.25);
    }

    /**
     * 播放击中墙音效 (原版FC: 短促400Hz方波)
     */
    playHit() {
        // 原版: 400Hz, 30ms, 方波
        this.createSquareOsc(400, 0.25, 0.03);
        setTimeout(() => this.createSquareOsc(300, 0.15, 0.02), 15);
    }

    /**
     * 播放玩家死亡音效 (原版FC: 下降音调)
     * 300Hz→100Hz持续500ms
     */
    playPlayerDeath() {
        const ctx = this.getCtx();
        if (!ctx) return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth'; // 原版FC用锯齿波模拟下降
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, ctx.currentTime + 0.5);

        gain.gain.setValueAtTime(0.25 * this.masterVolume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.5);
    }

    /**
     * 播放获得道具音效 (原版FC: 上升音阶)
     * C5→E5→G5→C6
     */
    playPowerup() {
        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        notes.forEach((freq, i) => {
            setTimeout(() => {
                this.createSquareOsc(freq, 0.2, 0.08);
            }, i * 60);
        });
    }

    /**
     * 播放开始界面BGM
     * 正弦波 + 800Hz低通 - 最柔和的旋律
     */
    playTitleBgm() {
        // 防止重复播放
        if (this.bgmPlaying) return;
        this.stopBgm();

        const ctx = this.getCtx();
        if (!ctx) {
            // AudioContext未就绪，标记等待用户交互后播放
            this.pendingTitleBgm = true;
            return;
        }

        this.bgmPlaying = true;

        // 更简单、更柔和的旋律 - 简单上下行循环
        const titleMelody = [
            // G4 → A4 → B4 → C5 → D5 (上行)
            [392.00, 500], [440.00, 500], [493.88, 500], [523.25, 500], [587.33, 500],
            // D5 → C5 → B4 → A4 → G4 (下行)
            [587.33, 500], [523.25, 500], [493.88, 500], [440.00, 500], [392.00, 500],
            // 停顿一下
            [392.00, 300],
            // 重复 A4 → G4 → E4 → D4 (小调下行)
            [440.00, 500], [392.00, 500], [329.63, 500], [293.66, 600],
            [293.66, 400], [329.63, 400], [392.00, 800],  // 回到主音 G4
        ];

        let index = 0;

        const playNote = () => {
            if (!this.bgmPlaying) return;

            const [freq, duration] = titleMelody[index];
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            const filter = ctx.createBiquadFilter();

            osc.type = 'sine';  // 正弦波，最柔和的音色
            osc.frequency.value = freq;

            filter.type = 'lowpass';
            filter.frequency.value = 800;  // 800Hz低通，更闷更柔和

            const now = ctx.currentTime;
            gain.gain.setValueAtTime(0.10 * this.masterVolume, now);
            gain.gain.setValueAtTime(0.10 * this.masterVolume, now + duration/1000 * 0.8);
            gain.gain.exponentialRampToValueAtTime(0.001, now + duration/1000);

            osc.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + duration/1000);

            index = (index + 1) % titleMelody.length;
        };

        // 播放标题BGM
        const timer = setInterval(() => {
            if (!this.bgmPlaying) {
                clearInterval(timer);
                return;
            }
            playNote();
        }, 400);

        this.bgmTimer = timer;
    }

    /**
     * 播放关卡开始音效 (原版FC)
     * A4→C5→E5 渐强
     */
    playRound() {
        this.createSquareOsc(440, 0.2, 0.2); // A4
        setTimeout(() => this.createSquareOsc(523.25, 0.2, 0.2), 200); // C5
        setTimeout(() => this.createSquareOsc(659.25, 0.25, 0.3), 400); // E5
    }

    /**
     * 播放关卡完成音效 (原版FC: 上行音阶)
     * C5→D5→E5→F5→G5→A5→B5→C6
     */
    playClear() {
        const notes = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50];
        notes.forEach((freq, i) => {
            setTimeout(() => {
                this.createSquareOsc(freq, 0.2, 0.12);
            }, i * 80);
        });
        // BGM循环: 约1秒后重新播放
        this.stopBgm();
        this.bgmTimer = setInterval(() => {
            notes.forEach((freq, i) => {
                setTimeout(() => {
                    this.createSquareOsc(freq, 0.2, 0.12);
                }, i * 80);
            });
        }, 1100);
        this.bgmPlaying = true;
    }

    /**
     * 播放游戏结束音效 (原版FC: 下行音阶)
     * G4→F4→E4→C4 缓慢
     */
    playGameOver() {
        const notes = [392.00, 349.23, 329.63, 261.63]; // G4, F4, E4, C4
        notes.forEach((freq, i) => {
            setTimeout(() => {
                this.createSquareOsc(freq, 0.2, 0.25);
            }, i * 250);
        });
        // BGM循环: 约1.2秒后重新播放
        this.stopBgm();
        this.bgmTimer = setInterval(() => {
            notes.forEach((freq, i) => {
                setTimeout(() => {
                    this.createSquareOsc(freq, 0.2, 0.25);
                }, i * 250);
            });
        }, 1200);
        this.bgmPlaying = true;
    }

    /**
     * 播放敌人射击音效 (原版FC: 简短高音)
     */
    playEnemyShoot() {
        // 原版敌人射击音: 高频短促
        this.createSquareOsc(800, 0.15, 0.02);
    }

    /**
     * 播放基地爆炸音效 (原版FC: 长爆炸)
     */
    playBaseExplosion() {
        const ctx = this.getCtx();
        if (!ctx) return;

        // 长的爆炸音效
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(30, ctx.currentTime + 0.8);

        gain.gain.setValueAtTime(0.5 * this.masterVolume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.8);

        this.createNoise(0.4, 0.6);
    }

    /**
     * 播放子弹碰撞边界 (原版FC: 低沉撞击)
     */
    playBoundaryHit() {
        // 原版: 低沉短促的噪音
        this.createNoise(0.3, 0.5);
    }

    /**
     * 播放子弹碰撞钢铁墙 (原版FC: 高频弹跳)
     */
    playBulletHitSteel() {
        // 原版: 短促高频方波
        this.createSquareOsc(1200, 0.15, 0.01);
        setTimeout(() => this.createSquareOsc(1000, 0.1, 0.01), 20);
    }

    /**
     * 播放敌人出现警告 (原版FC)
     */
    playEnemyWarning() {
        // 快速闪烁的低频音
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                this.createSquareOsc(200, 0.2, 0.05);
            }, i * 150);
        }
    }
}