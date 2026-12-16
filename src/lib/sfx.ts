/**
 * Subtle matte Web Audio synthesizer for mechanical clockwork, gears, and pull-cords.
 * Zero external audio assets; auto-unlocks cleanly on first gesture & page restore.
 */

const MUTE_KEY = 'mannu-sfx-muted';
const CHAPTER_NOTES = [392.0, 440.0, 493.88, 587.33]; // Warm G4-D5 felt notes
const BUMPER_NOTES = [293.66, 329.63, 392.0, 440.0]; // Soft brassy D4-A4 detent tones

let ctx: AudioContext | null = null;
let noiseBuffer: AudioBuffer | null = null;
let muted = false;
let lastRatchetMs = 0;

if (typeof window !== 'undefined') {
  try {
    muted = window.localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    muted = false;
  }

  const w = window as unknown as { __sfxGesturesBound?: boolean };
  if (!w.__sfxGesturesBound) {
    w.__sfxGesturesBound = true;
    const wake = (ev?: Event) => {
      const target = ev?.target as Element | null;
      if (target?.closest?.('#sfx-toggle-btn')) return;
      if (!muted) unlockAudio();
    };
    window.addEventListener('pointerdown', wake, { passive: true, capture: true });
    window.addEventListener('touchstart', wake, { passive: true, capture: true });
    window.addEventListener('keydown', wake, { passive: true, capture: true });
    window.addEventListener('pageshow', wake, { passive: true });
  }
}

function notifyAudioState(): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent('sfx:state', {
      detail: { live: !muted && ctx?.state === 'running', muted },
    }),
  );
}

function getContext(): AudioContext | null {
  if (typeof window === 'undefined' || muted) return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!ctx || ctx.state === 'closed') {
    ctx = new AudioCtx();
    ctx.addEventListener('statechange', notifyAudioState);
  }
  if (ctx.state === 'suspended') {
    void ctx
      .resume()
      .then(notifyAudioState)
      .catch(() => {});
  }
  return ctx;
}

function withReadyAudio(fn: (ac: AudioContext) => void): void {
  const ac = getContext();
  if (!ac) return;
  if (ac.state === 'running') {
    fn(ac);
    return;
  }
  void ac
    .resume()
    .then(() => {
      if (!muted && ac.state === 'running') fn(ac);
    })
    .catch(() => {});
}

function getNoiseBuffer(ac: AudioContext): AudioBuffer {
  if (noiseBuffer && noiseBuffer.sampleRate === ac.sampleRate) return noiseBuffer;
  const len = Math.floor(ac.sampleRate * 0.8);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i++) {
    const white = Math.random() * 2 - 1;
    last = (last + 0.08 * white) / 1.08;
    data[i] = last * 2.2;
  }
  noiseBuffer = buf;
  return buf;
}

export function unlockAudio(): void {
  getContext();
  notifyAudioState();
}

export function isAudioLive(): boolean {
  return !muted && ctx?.state === 'running';
}

export function isMuted(): boolean {
  return muted;
}

export function setMuted(next: boolean): boolean {
  muted = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
    } catch {
      // Ignore private browsing restrictions.
    }
  }
  if (!muted) unlockAudio();
  notifyAudioState();
  return muted;
}

export function toggleMuted(): boolean {
  return setMuted(!muted);
}

/** If suspended or muted, wakes & lights up audio cleanly; if already live, mutes it. */
export function toggleOrWakeAudio(): boolean {
  if (muted || !ctx || ctx.state !== 'running') {
    setMuted(false);
    playTick();
    return true;
  }
  setMuted(true);
  return false;
}

/** Crisp brass micro-click for pills and switches. */
export function playTick(): void {
  withReadyAudio((ac) => {
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.025);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.025, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.035);
  });
}

/** Soft damped brass gear-tooth ratchet click along scroll path (subtle clockwork escapement feel). */
export function playGearRatchet(): void {
  const wallNow = performance.now();
  if (wallNow - lastRatchetMs < 78) return;
  lastRatchetMs = wallNow;

  const ac = getContext();
  if (!ac || ac.state !== 'running') return;
  const now = ac.currentTime;

  const src = ac.createBufferSource();
  src.buffer = getNoiseBuffer(ac);

  const bp = ac.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(680, now);
  bp.Q.setValueAtTime(2.2, now);

  const g = ac.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.linearRampToValueAtTime(0.011, now + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 0.022);

  src.connect(bp);
  bp.connect(g);
  g.connect(ac.destination);
  src.start(now);
  src.stop(now + 0.026);

  // Subtle mechanical tooth body
  const tooth = ac.createOscillator();
  const toothGain = ac.createGain();
  tooth.type = 'sine';
  tooth.frequency.setValueAtTime(240, now);
  tooth.frequency.exponentialRampToValueAtTime(120, now + 0.016);
  toothGain.gain.setValueAtTime(0.0001, now);
  toothGain.gain.linearRampToValueAtTime(0.009, now + 0.003);
  toothGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
  tooth.connect(toothGain);
  toothGain.connect(ac.destination);
  tooth.start(now);
  tooth.stop(now + 0.022);
}

/** Soft warm wood/felt chime when reaching Chapters 01–04. */
export function playChapterPlink(chapterIndex: number): void {
  const ac = getContext();
  if (!ac || ac.state !== 'running') return;
  const now = ac.currentTime;
  const freq = CHAPTER_NOTES[Math.abs(chapterIndex) % CHAPTER_NOTES.length];

  const osc = ac.createOscillator();
  const filter = ac.createBiquadFilter();
  const gain = ac.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(920, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(0.018, now + 0.014);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ac.destination);
  osc.start(now);
  osc.stop(now + 0.26);
}

/** Taut thread tug + crisp pulley spool sound. */
export function playRopeTug(): void {
  withReadyAudio((ac) => {
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(185, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.18);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.036, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.24);
  });
}

/** Clockwork entry latch snap + door release swish. */
export function playLatchRelease(): void {
  withReadyAudio((ac) => {
    const now = ac.currentTime;
    [0, 0.08].forEach((offset, i) => {
      const start = now + offset;
      const src = ac.createBufferSource();
      src.buffer = getNoiseBuffer(ac);

      const hp = ac.createBiquadFilter();
      hp.type = 'bandpass';
      hp.frequency.setValueAtTime(i === 0 ? 1900 : 1200, start);
      hp.Q.setValueAtTime(2.6, start);

      const g = ac.createGain();
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.055, start + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, start + (i === 0 ? 0.035 : 0.36));

      src.connect(hp);
      hp.connect(g);
      g.connect(ac.destination);
      src.start(start);
      src.stop(start + (i === 0 ? 0.04 : 0.38));
    });
  });
}

/** Cable drop into 404 route. */
export function playFallWhoosh(): void {
  withReadyAudio((ac) => {
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const oscGain = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(160, now + 0.68);

    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.linearRampToValueAtTime(0.032, now + 0.06);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);

    osc.connect(oscGain);
    oscGain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.75);
  });
}

/** Heavy steel/brass toggle lever clunk for filter switches. */
export function playLeverClunk(): void {
  withReadyAudio((ac) => {
    const now = ac.currentTime;

    const thud = ac.createOscillator();
    const thudGain = ac.createGain();
    thud.type = 'triangle';
    thud.frequency.setValueAtTime(210, now);
    thud.frequency.exponentialRampToValueAtTime(72, now + 0.065);

    thudGain.gain.setValueAtTime(0.0001, now);
    thudGain.gain.linearRampToValueAtTime(0.065, now + 0.005);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    thud.connect(thudGain);
    thudGain.connect(ac.destination);
    thud.start(now);
    thud.stop(now + 0.08);

    const click = ac.createOscillator();
    const clickGain = ac.createGain();
    click.type = 'sine';
    click.frequency.setValueAtTime(1280, now + 0.025);
    click.frequency.exponentialRampToValueAtTime(620, now + 0.055);

    clickGain.gain.setValueAtTime(0.0001, now + 0.025);
    clickGain.gain.linearRampToValueAtTime(0.028, now + 0.028);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);

    click.connect(clickGain);
    clickGain.connect(ac.destination);
    click.start(now + 0.025);
    click.stop(now + 0.065);
  });
}

/** Brief electric servo motor spin-up or spin-down hum. */
export function playServoWhir(active: boolean): void {
  withReadyAudio((ac) => {
    const now = ac.currentTime;
    const osc = ac.createOscillator();
    const filter = ac.createBiquadFilter();
    const gain = ac.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(active ? 110 : 280, now);
    osc.frequency.exponentialRampToValueAtTime(active ? 290 : 95, now + 0.34);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.02, now + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ac.destination);
    osc.start(now);
    osc.stop(now + 0.38);
  });
}

/** Soft cushioned gear-detent click & warm mechanical knock for corner gears along path. */
export function playBumperPing(index = 0, allowResume = false): void {
  const trigger = (ac: AudioContext) => {
    const now = ac.currentTime;
    const freq = BUMPER_NOTES[Math.abs(index) % BUMPER_NOTES.length];

    // 1. Muted wooden/rubber spring thump
    const thump = ac.createOscillator();
    const thumpFilter = ac.createBiquadFilter();
    const thumpGain = ac.createGain();
    thump.type = 'triangle';
    thump.frequency.setValueAtTime(175, now);
    thump.frequency.exponentialRampToValueAtTime(64, now + 0.048);
    thumpFilter.type = 'lowpass';
    thumpFilter.frequency.setValueAtTime(520, now);

    thumpGain.gain.setValueAtTime(0.0001, now);
    thumpGain.gain.linearRampToValueAtTime(0.026, now + 0.007);
    thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);
    thump.connect(thumpFilter);
    thumpFilter.connect(thumpGain);
    thumpGain.connect(ac.destination);
    thump.start(now);
    thump.stop(now + 0.06);

    // 2. Soft gear-tooth pawl settle (16ms later)
    const pawlStart = now + 0.016;
    const pawlNoise = ac.createBufferSource();
    pawlNoise.buffer = getNoiseBuffer(ac);
    const pawlBp = ac.createBiquadFilter();
    pawlBp.type = 'bandpass';
    pawlBp.frequency.setValueAtTime(560, pawlStart);
    pawlBp.Q.setValueAtTime(2.0, pawlStart);
    const pawlGain = ac.createGain();
    pawlGain.gain.setValueAtTime(0.0001, pawlStart);
    pawlGain.gain.linearRampToValueAtTime(0.014, pawlStart + 0.004);
    pawlGain.gain.exponentialRampToValueAtTime(0.0001, pawlStart + 0.026);
    pawlNoise.connect(pawlBp);
    pawlBp.connect(pawlGain);
    pawlGain.connect(ac.destination);
    pawlNoise.start(pawlStart);
    pawlNoise.stop(pawlStart + 0.03);

    // 3. Muffled warm low-octave resonance (zero sharp high ping)
    const body = ac.createOscillator();
    const bodyFilter = ac.createBiquadFilter();
    const bodyGain = ac.createGain();
    body.type = 'sine';
    body.frequency.setValueAtTime(freq, now);
    bodyFilter.type = 'lowpass';
    bodyFilter.frequency.setValueAtTime(780, now);

    bodyGain.gain.setValueAtTime(0.0001, now);
    bodyGain.gain.linearRampToValueAtTime(0.014, now + 0.012);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    body.connect(bodyFilter);
    bodyFilter.connect(bodyGain);
    bodyGain.connect(ac.destination);
    body.start(now);
    body.stop(now + 0.2);
  };

  if (allowResume) {
    withReadyAudio(trigger);
    return;
  }
  const ac = getContext();
  if (ac && ac.state === 'running') trigger(ac);
}
