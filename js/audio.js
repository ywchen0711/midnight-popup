// All sound is made here with WebAudio: a cold drone, paper sounds and the scare stings.
let ctx = null, master = null, droneGain = null, beat = null;
export const SND = { on: true };

export function init() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = SND.on ? 0.8 : 0;
  master.connect(ctx.destination);
}
export function setOn(on) {
  SND.on = on;
  if (master) master.gain.setTargetAtTime(on ? 0.8 : 0, ctx.currentTime, 0.05);
}

let noiseBuf = null;
function noise() {
  if (!noiseBuf) {
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const s = ctx.createBufferSource();
  s.buffer = noiseBuf;
  s.loop = true;
  return s;
}
function env(g, t, a, peak, d) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
}
function osc(type, f, t, a, peak, d, dest = master, detune = 0) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune;
  env(g, t, a, peak, d);
  o.connect(g).connect(dest);
  o.start(t); o.stop(t + a + d + 0.05);
  return o;
}
function noiseHit(t, { type = 'bandpass', f = 1000, f2 = null, q = 1, a = 0.005, peak = 0.3, d = 0.2 } = {}) {
  const n = noise(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
  fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
  if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + d);
  env(g, t, a, peak, d);
  n.connect(fl).connect(g).connect(master);
  n.start(t, Math.random()); n.stop(t + a + d + 0.05);
}

// a low, uneasy wind + detuned hum under the whole book
export function drone(on, mood = 'zombie') {
  if (!ctx) return;
  if (droneGain) { const g = droneGain; g.gain.setTargetAtTime(0, ctx.currentTime, 0.5); setTimeout(() => g.disconnect(), 3000); droneGain = null; }
  if (!on) return;
  droneGain = ctx.createGain();
  droneGain.gain.value = 0;
  droneGain.gain.setTargetAtTime(0.5, ctx.currentTime, 1.5);
  droneGain.connect(master);
  const base = mood === 'vampire' ? 55 : 49;
  for (const [m, dt, v] of [[1, -7, 0.05], [1.5, 6, 0.025], [2.02, 0, 0.018], [0.5, 3, 0.05]]) {
    const o = ctx.createOscillator(), g = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
    o.type = mood === 'vampire' ? 'sawtooth' : 'triangle'; o.frequency.value = base * m; o.detune.value = dt;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 380;
    g.gain.value = v; lfo.frequency.value = 0.07 + Math.random() * 0.1; lg.gain.value = v * 0.8;
    lfo.connect(lg).connect(g.gain);
    o.connect(lp).connect(g).connect(droneGain);
    o.start(); lfo.start();
  }
  const n = noise(), bp = ctx.createBiquadFilter(), ng = ctx.createGain(), lfo = ctx.createOscillator(), lg = ctx.createGain();
  bp.type = 'bandpass'; bp.frequency.value = 500; bp.Q.value = 0.7;
  lfo.frequency.value = 0.09; lg.gain.value = 320; lfo.connect(lg).connect(bp.frequency);
  ng.gain.value = 0.05;
  n.connect(bp).connect(ng).connect(droneGain);
  n.start(); lfo.start();
}

export function sfx(name) {
  if (!ctx || !SND.on) return;
  const t = ctx.currentTime;
  switch (name) {
    case 'turn': noiseHit(t, { f: 2400, f2: 700, q: 0.8, a: 0.05, peak: 0.25, d: 0.35 }); noiseHit(t + 0.32, { type: 'lowpass', f: 900, a: 0.003, peak: 0.25, d: 0.08 }); break;
    case 'fold': for (let i = 0; i < 4; i++) noiseHit(t + i * 0.06 + Math.random() * 0.03, { f: 1800 + Math.random() * 1500, q: 2, a: 0.002, peak: 0.08, d: 0.05 }); break;
    case 'tab': noiseHit(t, { f: 3000, q: 3, a: 0.002, peak: 0.08, d: 0.04 }); break;
    case 'pop': {
      // the scare: paper snap, a low boom and a screeching cluster
      noiseHit(t, { type: 'highpass', f: 1500, a: 0.001, peak: 0.6, d: 0.12 });
      const b = osc('sine', 90, t, 0.005, 0.9, 0.9); b.frequency.exponentialRampToValueAtTime(32, t + 0.8);
      for (const [f, dt] of [[466, 0], [494, 12], [523, -9], [740, 7], [784, -14]]) { const o = osc('sawtooth', f, t + 0.01, 0.01, 0.07, 1.4, master, dt); o.frequency.exponentialRampToValueAtTime(f * 0.94, t + 1.4); }
      noiseHit(t + 0.02, { f: 3200, f2: 1200, q: 4, a: 0.01, peak: 0.25, d: 0.9 });
      break;
    }
    case 'thunder': noiseHit(t, { type: 'lowpass', f: 600, f2: 120, a: 0.01, peak: 0.7, d: 2.2 }); noiseHit(t, { type: 'highpass', f: 2000, a: 0.002, peak: 0.3, d: 0.15 }); break;
    case 'whisper':
      for (let i = 0; i < 6; i++) noiseHit(t + i * 0.28 + Math.random() * 0.1, { f: 2500 + Math.random() * 2500, q: 6, a: 0.08, peak: 0.07, d: 0.22 });
      break;
    case 'knock': for (const k of [0, 0.22, 0.44]) { noiseHit(t + k, { type: 'lowpass', f: 300, a: 0.002, peak: 0.6, d: 0.12 }); osc('sine', 110, t + k, 0.002, 0.3, 0.1); } break;
    case 'open': osc('sine', 220, t, 0.3, 0.05, 1.5).frequency.exponentialRampToValueAtTime(330, t + 1.6); osc('sine', 233, t, 0.3, 0.05, 1.5); break;
    case 'end': for (const [i, f] of [[0, 220], [1, 208], [2, 196], [3, 147]]) osc('triangle', f, t + i * 0.45, 0.02, 0.12, 1.2); break;
  }
}

export function heartbeat(on) {
  if (beat) { clearInterval(beat); beat = null; }
  if (!on || !ctx) return;
  const thump = () => { if (!SND.on) return; const t = ctx.currentTime; for (const [k, v] of [[0, 0.7], [0.22, 0.45]]) { const o = osc('sine', 62, t + k, 0.005, v, 0.18); o.frequency.exponentialRampToValueAtTime(38, t + k + 0.18); } };
  thump();
  beat = setInterval(thump, 860);
}
