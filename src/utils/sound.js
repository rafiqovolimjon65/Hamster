// Lightweight Web Audio API sound effects — no external files needed
let ctx = null;

function getCtx() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  return ctx;
}

function playTone(freq, type, duration, volume = 0.15) {
  try {
    const ac = getCtx();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ac.currentTime);
    gain.gain.setValueAtTime(volume, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + duration);
    osc.start(ac.currentTime);
    osc.stop(ac.currentTime + duration);
  } catch {}
}

export const sound = {
  tap:     () => playTone(880, "sine",     0.08, 0.12),
  coin:    () => playTone(1200, "sine",    0.15, 0.18),
  buy:     () => { playTone(440, "square", 0.1, 0.1); setTimeout(() => playTone(660, "square", 0.1, 0.1), 80); },
  reward:  () => { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => playTone(f, "sine", 0.2, 0.2), i * 80)); },
  error:   () => playTone(200, "sawtooth", 0.15, 0.1),
  boost:   () => { [300, 500, 700, 900].forEach((f, i) => setTimeout(() => playTone(f, "sine", 0.15, 0.15), i * 60)); },
};
