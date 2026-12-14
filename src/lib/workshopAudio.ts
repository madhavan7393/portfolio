"use client";

export type PropMaterial = "metal" | "paper" | "wood" | "porcelain" | "novelty";

/**
 * Synthesized Web Audio engine for mechanical detents, radio static sweeps,
 * brass toggle snaps, and optional diesel idle / 16mm projector shutter purrs.
 */
class WorkshopAudioEngine {
  private ctx: AudioContext | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private enabled = false;
  private ambientNodes: { stop: () => void } | null = null;
  private sfxRaw = new Map<string, ArrayBuffer>();
  private sfxBuffers = new Map<string, AudioBuffer>();

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        const comp = this.ctx.createDynamicsCompressor();
        comp.threshold.value = -14;
        comp.knee.value = 18;
        comp.ratio.value = 6;
        comp.attack.value = 0.003;
        comp.release.value = 0.12;
        comp.connect(this.ctx.destination);
        this.compressor = comp;
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.ensureContext();
      this.playToggleSnap(true);
    } else {
      this.stopAmbientPurr();
    }
  }

  /** Crisp Bakelite rotary detent clack */
  public playDialDetent(force = false): void {
    if (!this.enabled && !force) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // Low mechanical body thump
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(58, now + 0.028);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.032);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.035);

    // High metallic detent transient
    const tickOsc = ctx.createOscillator();
    const tickGain = ctx.createGain();
    tickOsc.type = "square";
    tickOsc.frequency.setValueAtTime(2200, now);
    tickOsc.frequency.exponentialRampToValueAtTime(640, now + 0.012);

    tickGain.gain.setValueAtTime(0.045, now);
    tickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.015);

    tickOsc.connect(tickGain);
    tickGain.connect(ctx.destination);
    tickOsc.start(now);
    tickOsc.stop(now + 0.018);
  }

  /** Brief vintage AM radio tuning hiss settling into detent lock */
  public playRadioTuneSweep(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const duration = 0.14;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.35;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(950, now);
    filter.frequency.exponentialRampToValueAtTime(2100, now + duration);
    filter.Q.value = 3.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
    noise.stop(now + duration);

    setTimeout(() => this.playDialDetent(), 110);
  }

  /** Heavy two-stage brass toggle switch snap */
  public playToggleSnap(on: boolean): void {
    if (!this.enabled && !on) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(on ? 320 : 210, now);
    osc.frequency.exponentialRampToValueAtTime(on ? 95 : 55, now + 0.036);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, now);

    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.042);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.045);
  }

  /** Subtle hover Easter egg: 4-cylinder diesel idle pulse or 24fps film projector shutter */
  public startAmbientPurr(mode: "diesel" | "projector"): void {
    if (!this.enabled) return;
    this.stopAmbientPurr();

    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (mode === "diesel") {
      // Warm 4-stroke diesel idle cadence (~54Hz sub-thrum pulsed at ~12Hz)
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const masterGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(54, now);

      lfo.type = "sine";
      lfo.frequency.setValueAtTime(12.5, now);
      lfoGain.gain.setValueAtTime(0.025, now);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(180, now);

      masterGain.gain.setValueAtTime(0.001, now);
      masterGain.gain.linearRampToValueAtTime(0.045, now + 0.25);

      lfo.connect(lfoGain);
      lfoGain.connect(masterGain.gain);

      osc.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      osc.start(now);
      lfo.start(now);

      this.ambientNodes = {
        stop: () => {
          try {
            const t = ctx.currentTime;
            masterGain.gain.setValueAtTime(masterGain.gain.value, t);
            masterGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
            osc.stop(t + 0.16);
            lfo.stop(t + 0.16);
          } catch {
            // ignore already stopped
          }
        },
      };
    } else {
      // 16mm projector 24fps mechanical shutter flutter
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        // Rhythmic 24fps shutter gate envelope
        const phase = (i / ctx.sampleRate) * 24;
        const gate = phase % 1 < 0.18 ? 1 : 0.15;
        data[i] = (Math.random() * 2 - 1) * gate * 0.22;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(680, now);
      filter.Q.value = 1.6;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.04, now + 0.2);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);

      this.ambientNodes = {
        stop: () => {
          try {
            const t = ctx.currentTime;
            gain.gain.setValueAtTime(gain.gain.value, t);
            gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);
            noise.stop(t + 0.16);
          } catch {
            // ignore
          }
        },
      };
    }
  }

  public stopAmbientPurr(): void {
    if (this.ambientNodes) {
      this.ambientNodes.stop();
      this.ambientNodes = null;
    }
  }

  /** Tactile material sound for dragging/releasing carnival props (0.9x–1.1x pitch) */
  public playPropSound(material: PropMaterial, intensity = 0.75): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const pitch = 0.9 + Math.random() * 0.2;
    const vol = Math.max(0.15, Math.min(1, intensity));
    const dest = this.compressor ?? ctx.destination;

    if (material === "metal") {
      // Crisp antique-brass clink
      [1480, 2420].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq * pitch, now);
        osc.frequency.exponentialRampToValueAtTime(freq * pitch * 0.94, now + 0.16);
        gain.gain.setValueAtTime((idx === 0 ? 0.24 : 0.14) * vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + 0.19);
      });
      return;
    }

    if (material === "paper") {
      // Dry cardstock flick / whoosh
      const dur = 0.09;
      const bufSize = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(2200 * pitch, now);
      filter.Q.value = 1.4;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.32 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      noise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      noise.start(now);
      noise.stop(now + dur);
      return;
    }

    if (material === "porcelain") {
      // Delicate hollow ceramic tap
      [1950, 3150].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq * pitch, now);
        gain.gain.setValueAtTime((idx === 0 ? 0.24 : 0.12) * vol, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
        osc.connect(gain);
        gain.connect(dest);
        osc.start(now);
        osc.stop(now + 0.12);
      });
      return;
    }

    if (material === "novelty") {
      // Warm muffled toy-drum / horn thump + bright overtone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(190 * pitch, now);
      osc.frequency.exponentialRampToValueAtTime(68 * pitch, now + 0.12);
      gain.gain.setValueAtTime(0.34 * vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);

      const over = ctx.createOscillator();
      const overGain = ctx.createGain();
      over.type = "sawtooth";
      over.frequency.setValueAtTime(420 * pitch, now);
      over.frequency.exponentialRampToValueAtTime(280 * pitch, now + 0.08);
      overGain.gain.setValueAtTime(0.08 * vol, now);
      overGain.gain.exponentialRampToValueAtTime(0.001, now + 0.085);
      over.connect(overGain);
      overGain.connect(dest);
      over.start(now);
      over.stop(now + 0.09);
      return;
    }

    // Default: "wood" — hollow wooden dice clack + crisp knock
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(380 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(140 * pitch, now + 0.05);
    gain.gain.setValueAtTime(0.28 * vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);

    const knock = ctx.createOscillator();
    const knockGain = ctx.createGain();
    knock.type = "sine";
    knock.frequency.setValueAtTime(1100 * pitch, now);
    knock.frequency.exponentialRampToValueAtTime(420 * pitch, now + 0.018);
    knockGain.gain.setValueAtTime(0.14 * vol, now);
    knockGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
    knock.connect(knockGain);
    knockGain.connect(dest);
    knock.start(now);
    knock.stop(now + 0.022);
  }

  /** Subtle velvet/wood table-slide scuff while dragging fast */
  public playPropSlide(speed = 0.5): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const dur = 0.045;
    const bufSize = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(750 * (0.9 + Math.random() * 0.2), now);
    filter.Q.value = 1.2;

    const gain = ctx.createGain();
    const level = Math.min(0.11, 0.05 + speed * 0.06);
    gain.gain.setValueAtTime(level, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);

    const dest = this.compressor ?? ctx.destination;
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    noise.start(now);
    noise.stop(now + dur);
  }

  /** Preload audio files into memory on site load for zero-delay playback */
  public preloadSfx(urls: string[]): void {
    if (typeof window === "undefined") return;
    for (const url of urls) {
      if (this.sfxRaw.has(url) || this.sfxBuffers.has(url)) continue;
      fetch(url)
        .then((r) => (r.ok ? r.arrayBuffer() : null))
        .then((buf) => {
          if (!buf) return;
          this.sfxRaw.set(url, buf);
          if (this.ctx) {
            this.ctx
              .decodeAudioData(buf.slice(0))
              .then((decoded) => this.sfxBuffers.set(url, decoded))
              .catch(() => {});
          }
        })
        .catch(() => {});
    }
  }

  /** Play a preloaded SFX buffer immediately (falls back to HTMLAudioElement on cold load) */
  public playSfx(
    url: string,
    options: { loop?: boolean; volume?: number } = {}
  ): { stop: () => void } {
    const { loop = false, volume = 0.75 } = options;
    const ctx = this.ensureContext();
    const cached = this.sfxBuffers.get(url);

    if (ctx && cached) {
      const source = ctx.createBufferSource();
      source.buffer = cached;
      source.loop = loop;
      const gain = ctx.createGain();
      gain.gain.value = volume;
      source.connect(gain);
      gain.connect(ctx.destination);
      source.start(0);
      return {
        stop: () => {
          try {
            source.stop();
          } catch {
            // ignore
          }
        },
      };
    }

    // Decode raw buffer in background for next play if available
    const raw = this.sfxRaw.get(url);
    if (ctx && raw && !this.sfxBuffers.has(url)) {
      ctx
        .decodeAudioData(raw.slice(0))
        .then((decoded) => this.sfxBuffers.set(url, decoded))
        .catch(() => {});
    }

    const audio = new Audio(url);
    audio.preload = "auto";
    audio.loop = loop;
    audio.volume = volume;
    audio.play().catch(() => {});
    return {
      stop: () => {
        audio.pause();
        audio.currentTime = 0;
      },
    };
  }
}

export const workshopAudio = new WorkshopAudioEngine();
