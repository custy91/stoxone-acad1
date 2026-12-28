let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(freq: number, duration = 0.08, type: OscillatorType = "sine", gainVal = 0.08) {
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // ignore audio errors in restricted browsers
  }
}

export function playTick(enabled: boolean) {
  if (!enabled) return;
  playTone(520, 0.035, "triangle", 0.04);
}

export function playWin(enabled: boolean) {
  if (!enabled) return;
  playTone(523.25, 0.12, "sine", 0.09);
  setTimeout(() => playTone(659.25, 0.12, "sine", 0.09), 90);
  setTimeout(() => playTone(783.99, 0.22, "sine", 0.1), 180);
}

export function playError(enabled: boolean) {
  if (!enabled) return;
  playTone(220, 0.14, "sawtooth", 0.05);
}
