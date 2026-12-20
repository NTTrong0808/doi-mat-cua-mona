/**
 * Warm, Erik Satie (Gymnopédie) inspired ambient felt-piano synthesizer
 * using the browser's built-in Web Audio API — zero external dependencies.
 */
class MuseumAmbientPiano {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timerId: number | null = null;
  private step = 0;
  private isPlaying = false;

  // Poetic slow Parisian chord progression (Hz): Dmaj7 -> Gmaj7 -> Bm7 -> Em9 -> Gmaj7 -> A7sus4
  private readonly chords: number[][] = [
    [146.83, 220.0, 277.18, 369.99], // Dmaj7
    [196.0, 246.94, 369.99, 493.88], // Gmaj7
    [123.47, 220.0, 293.66, 369.99], // Bm7
    [164.81, 246.94, 293.66, 369.99], // Em9
    [196.0, 293.66, 369.99, 440.0],  // Gmaj9
    [110.0, 220.0, 293.66, 329.63],  // A7sus4
  ];

  private readonly melodyNotes: (number | null)[] = [
    554.37, 587.33, 493.88, 440.0, 369.99, null,
    587.33, 659.25, 554.37, 493.88, 440.0, null,
  ];

  private playFeltNote(freq: number, startTime: number, duration: number, volume: number) {
    if (!this.ctx || !this.masterGain) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    // Soft felt-piano timbre: sine + warm detuned triangle through lowpass
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, startTime);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 1.002, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1150, startTime);
    filter.frequency.exponentialRampToValueAtTime(360, startTime + duration);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + 0.08);
    osc2.stop(startTime + duration + 0.08);
  }

  private scheduleBeat = () => {
    if (!this.isPlaying || !this.ctx) return;
    const now = this.ctx.currentTime + 0.05;
    const chord = this.chords[this.step % this.chords.length];

    // Gentle arpeggiated waltz chord
    chord.forEach((freq, idx) => {
      const offset = idx * 0.22;
      const vol = idx === 0 ? 0.14 : 0.075;
      this.playFeltNote(freq, now + offset, 4.4, vol);
    });

    // Occasional high delicate melody note
    const melody = this.melodyNotes[this.step % this.melodyNotes.length];
    if (melody) {
      this.playFeltNote(melody, now + 1.35, 3.6, 0.065);
    }

    this.step += 1;
    this.timerId = window.setTimeout(this.scheduleBeat, 3600);
  };

  public start() {
    if (this.isPlaying) return;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.isPlaying = true;
    this.masterGain!.gain.cancelScheduledValues(this.ctx.currentTime);
    this.masterGain!.gain.linearRampToValueAtTime(0.55, this.ctx.currentTime + 1.2);
    this.scheduleBeat();
  }

  public stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.6);
    }
  }
}

export const ambientPiano = new MuseumAmbientPiano();
