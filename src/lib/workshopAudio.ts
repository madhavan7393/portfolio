"use client";

/**
 * Synthesized Web Audio engine for mechanical detents, radio static sweeps,
 * brass toggle snaps, and optional diesel idle / 16mm projector shutter purrs.
 */
class WorkshopAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = false;
  private ambientNodes: { stop: () => void } | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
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
}

export const workshopAudio = new WorkshopAudioEngine();
