/**
 * Renders the site's original audio from scratch — no samples, no third-party
 * recordings, so there is nothing to license:
 *
 *   public/audio/amapiano-loop.mp3  16-bar Amapiano instrumental (112 BPM, F minor),
 *                                   padded for gap-free looping (see lib/sound.ts)
 *   public/audio/intro-sting.mp3    9 s "commercial" logo sting timed to the intro video
 *
 * Run: node scripts/synth-audio.mjs   (needs ffmpeg with libmp3lame on PATH)
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SR = 44100;
const TAU = Math.PI * 2;

/* ---------- utilities ---------- */

function makeRng(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rand = makeRng(20261203);
const noise = () => rand() * 2 - 1;
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);
const secs = (s) => Math.round(s * SR);

/** RBJ biquad, applied to a copy. */
function biquad(x, type, f, q = 0.707) {
  const w = (TAU * Math.min(f, SR * 0.45)) / SR;
  const c = Math.cos(w);
  const a = Math.sin(w) / (2 * q);
  let b0, b1, b2;
  if (type === "lp") [b0, b1, b2] = [(1 - c) / 2, 1 - c, (1 - c) / 2];
  else if (type === "hp") [b0, b1, b2] = [(1 + c) / 2, -(1 + c), (1 + c) / 2];
  else [b0, b1, b2] = [a, 0, -a]; // band-pass, 0 dB peak
  const a0 = 1 + a, a1 = -2 * c, a2 = 1 - a;
  const out = new Float32Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const y = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1; x1 = x[i]; y2 = y1; y1 = y;
    out[i] = y;
  }
  return out;
}

/** State-variable filter with a cutoff that can move every sample. */
function svf(x, cutoff, q, mode) {
  const out = new Float32Array(x.length);
  const k = 1 / q;
  let ic1 = 0, ic2 = 0;
  for (let i = 0; i < x.length; i++) {
    const g = Math.tan((Math.PI * Math.min(cutoff(i), SR * 0.45)) / SR);
    const a1 = 1 / (1 + g * (g + k)), a2 = g * a1, a3 = g * a2;
    const v3 = x[i] - ic2;
    const v1 = a1 * ic1 + a2 * v3;
    const v2 = ic2 + a2 * ic1 + a3 * v3;
    ic1 = 2 * v1 - ic1;
    ic2 = 2 * v2 - ic2;
    out[i] = mode === "lp" ? v2 : mode === "bp" ? v1 : x[i] - k * v1 - v2;
  }
  return out;
}

/** Freeverb-style stereo reverb (8 damped combs + 4 all-passes per side). */
function reverb(inL, inR, { room = 0.86, damp = 0.3, predelay = 0.018 } = {}) {
  const n = inL.length;
  const outL = new Float32Array(n), outR = new Float32Array(n);
  const combs = [1116, 1188, 1277, 1356, 1422, 1491, 1557, 1617];
  const alls = [556, 441, 341, 225];
  const pre = secs(predelay);
  for (const [out, spread] of [[outL, 0], [outR, 23]]) {
    const cb = combs.map((d) => ({ buf: new Float32Array(d + spread), i: 0, store: 0 }));
    const ab = alls.map((d) => ({ buf: new Float32Array(d + spread), i: 0 }));
    for (let s = 0; s < n; s++) {
      const j = s - pre;
      const input = j >= 0 ? (inL[j] + inR[j]) * 0.015 : 0;
      let acc = 0;
      for (const c of cb) {
        const y = c.buf[c.i];
        c.store = y * (1 - damp) + c.store * damp;
        c.buf[c.i] = input + c.store * room;
        if (++c.i >= c.buf.length) c.i = 0;
        acc += y;
      }
      for (const a of ab) {
        const b = a.buf[a.i];
        a.buf[a.i] = acc + b * 0.5;
        if (++a.i >= a.buf.length) a.i = 0;
        acc = b - acc;
      }
      out[s] = acc;
    }
  }
  return [outL, outR];
}

class Mix {
  constructor(n) {
    this.n = n;
    this.L = new Float32Array(n); this.R = new Float32Array(n);
    this.sL = new Float32Array(n); this.sR = new Float32Array(n); // reverb send
  }
  /** Place a mono (or [L, R]) sound at sample `at`, equal-power pan -1..1. */
  put(at, sig, { gain = 1, pan = 0, send = 0 } = {}) {
    const [l, r] = Array.isArray(sig) ? sig : [sig, sig];
    const gl = Math.cos(((pan + 1) * Math.PI) / 4) * Math.SQRT2 * gain;
    const gr = Math.sin(((pan + 1) * Math.PI) / 4) * Math.SQRT2 * gain;
    for (let i = 0; i < l.length; i++) {
      const j = at + i;
      if (j < 0 || j >= this.n) continue;
      this.L[j] += l[i] * gl; this.R[j] += r[i] * gr;
      if (send) { this.sL[j] += l[i] * gl * send; this.sR[j] += r[i] * gr * send; }
    }
  }
  render(wet) {
    const [wL, wR] = reverb(this.sL, this.sR);
    for (let i = 0; i < this.n; i++) { this.L[i] += wL[i] * wet; this.R[i] += wR[i] * wet; }
    return [this.L, this.R];
  }
}

const env = (t, attack, decay) => Math.min(1, t / attack) * Math.exp(-t / decay);
const gate = (t, len, rel) => (t < len ? 1 : Math.exp(-(t - len) / rel));

/* ---------- instruments ---------- */

function kick(vel = 1) {
  const n = secs(0.36), out = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    ph += (TAU * (46 + 100 * Math.exp(-t / 0.026))) / SR;
    out[i] = Math.tanh(1.6 * Math.sin(ph) * env(t, 0.0015, 0.15)) * vel + noise() * Math.exp(-t / 0.0022) * 0.2 * vel;
  }
  return out;
}

/** The Amapiano log drum: a knocked, pitch-dipping, slightly overdriven bass tone. */
function logDrum(freq, len, vel = 1) {
  const n = secs(len + 0.3), raw = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const f = freq * (1 + 0.85 * Math.exp(-t / 0.009)) * (1 - 0.025 * Math.min(t / 0.45, 1));
    ph += (TAU * f) / SR;
    const tone = Math.sin(ph) + 0.42 * Math.sin(2 * ph + 0.4) + 0.16 * Math.sin(3 * ph + 1.1);
    raw[i] = (Math.tanh(2.3 * tone * env(t, 0.0015, 0.32) * gate(t, len, 0.045)) / Math.tanh(2.3)) * vel;
  }
  const knock = biquad(Float32Array.from({ length: secs(0.03) }, (_, i) => noise() * Math.exp(-i / SR / 0.005)), "bp", 950, 2);
  const out = biquad(raw, "lp", 1500, 0.8);
  for (let i = 0; i < knock.length; i++) out[i] += knock[i] * 0.45 * vel;
  return out;
}

/** FM electric piano (Rhodes-like), returned as a slightly detuned stereo pair. */
function keys(freq, len, vel = 1, decay = 1.4) {
  const n = secs(len + 0.7);
  return [-3, 3].map((cents) => {
    const f = freq * 2 ** (cents / 1200), out = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const index = 1.5 * vel * Math.exp(-t / 0.32) + 0.3;
      const body = Math.sin(TAU * f * t + index * Math.sin(TAU * f * t));
      const tine = 0.13 * vel * Math.sin(TAU * f * 7.03 * t) * Math.exp(-t / 0.028);
      out[i] = (body * env(t, 0.002, decay) + tine) * gate(t, len, 0.09) * vel;
    }
    return out;
  });
}

function pad(freqs, len, attack = 0.5, release = 0.7) {
  const n = secs(len + release * 3);
  const sides = [-6, 6].map((cents) => {
    const out = new Float32Array(n);
    for (const f0 of freqs) {
      const f = f0 * 2 ** (cents / 1200);
      for (let i = 0; i < n; i++) {
        const t = i / SR;
        let s = 0;
        for (let h = 1; h <= 6; h++) s += Math.sin(TAU * f * h * t + h) / h;
        out[i] += s * Math.min(1, t / attack) * gate(t, len, release);
      }
    }
    return biquad(out, "lp", 1300, 0.6);
  });
  return sides;
}

function shaker(vel) {
  const n = secs(0.09);
  const x = Float32Array.from({ length: n }, (_, i) => noise() * env(i / SR, 0.006, 0.026));
  return biquad(biquad(x, "hp", 5200), "bp", 9000, 0.7).map((v) => v * vel * 2.2);
}

function openHat(vel) {
  const n = secs(0.28);
  const x = Float32Array.from({ length: n }, (_, i) => noise() * env(i / SR, 0.001, 0.085));
  return biquad(x, "hp", 7500).map((v) => v * vel);
}

function clap(vel) {
  const n = secs(0.32);
  const x = Float32Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    let e = Math.exp(-t / 0.12) * 0.55;
    for (let k = 0; k < 3; k++) if (t >= k * 0.0095) e += Math.exp(-(t - k * 0.0095) / 0.0035) * 0.8;
    return noise() * e;
  });
  return biquad(biquad(x, "bp", 1150, 0.9), "hp", 420).map((v) => v * vel * 1.8);
}

function wood(freq, vel) {
  const n = secs(0.13);
  return Float32Array.from({ length: n }, (_, i) => {
    const t = i / SR;
    return (Math.sin(TAU * freq * t) * Math.exp(-t / 0.032) + 0.45 * Math.sin(TAU * freq * 2.71 * t) * Math.exp(-t / 0.014) + noise() * Math.exp(-t / 0.0015) * 0.3) * vel;
  });
}

/** Soft, breathy flute-like lead. */
function lead(freq, len, vel = 1) {
  const n = secs(len + 0.3), out = new Float32Array(n);
  let ph = 0;
  const breath = biquad(Float32Array.from({ length: n }, noise), "bp", freq * 2, 1.5);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const vib = 1 + 0.0045 * Math.min(1, Math.max(0, (t - 0.12) / 0.2)) * Math.sin(TAU * 5.2 * t);
    ph += (TAU * freq * vib) / SR;
    const e = Math.min(1, t / 0.035) * gate(t, len, 0.12);
    out[i] = (Math.sin(ph) + 0.28 * Math.sin(2 * ph) + 0.08 * Math.sin(3 * ph) + breath[i] * 0.35) * e * vel;
  }
  return out;
}

function bell(freq, vel, decay = 1.4) {
  const n = secs(decay * 3), out = new Float32Array(n);
  const partials = [[1, 1, 1], [2.0, 0.5, 0.6], [3.01, 0.3, 0.4], [4.17, 0.22, 0.25], [5.43, 0.12, 0.15]];
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    let s = 0;
    for (const [r, a, d] of partials) s += a * Math.sin(TAU * freq * r * t) * Math.exp(-t / (decay * d));
    out[i] = s * Math.min(1, t / 0.002) * vel;
  }
  return out;
}

/* ---------- output ---------- */

/** Rumble cut, level to a sane peak, light soft-clip on the very top, final peak. */
function finish(L, R, peak = 0.89) {
  L = biquad(biquad(L, "hp", 32), "hp", 32);
  R = biquad(biquad(R, "hp", 32), "hp", 32);
  let pre = 0;
  for (let i = 0; i < L.length; i++) pre = Math.max(pre, Math.abs(L[i]), Math.abs(R[i]));
  const drive = 1.25 / pre; // peaks land at tanh(1.25): ~1.5 dB of gentle limiting
  let max = 0;
  for (let i = 0; i < L.length; i++) {
    L[i] = Math.tanh(L[i] * drive); R[i] = Math.tanh(R[i] * drive);
    max = Math.max(max, Math.abs(L[i]), Math.abs(R[i]));
  }
  console.log(`  pre-master peak ${pre.toFixed(2)}`);
  const g = peak / max;
  let sum = 0;
  for (let i = 0; i < L.length; i++) { L[i] *= g; R[i] *= g; sum += L[i] * L[i] + R[i] * R[i]; }
  return { L, R, rmsDb: 10 * Math.log10(sum / (2 * L.length)) };
}

function writeMp3(path, L, R) {
  const dir = mkdtempSync(join(tmpdir(), "jt-audio-"));
  const wav = join(dir, "out.wav");
  const n = L.length, data = Buffer.alloc(44 + n * 4);
  data.write("RIFF", 0); data.writeUInt32LE(36 + n * 4, 4); data.write("WAVEfmt ", 8);
  data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(2, 22);
  data.writeUInt32LE(SR, 24); data.writeUInt32LE(SR * 4, 28); data.writeUInt16LE(4, 32); data.writeUInt16LE(16, 34);
  data.write("data", 36); data.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) {
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i])) * 32767), 44 + i * 4);
    data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i])) * 32767), 46 + i * 4);
  }
  writeFileSync(wav, data);
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", wav, "-map_metadata", "-1", "-c:a", "libmp3lame", "-b:a", "160k", path]);
}

/* ---------- the Amapiano loop ---------- */

const BPM = 112;
const S16 = (SR * 60) / BPM / 4; // samples per 16th (5906.25)
const BARS = 16;
const LOOP = Math.round(BARS * 16 * S16); // 1,512,000 samples = 34.2857 s
export const LOOP_PAD = 0.25; // seconds of wrap-around padding on each side

function renderLoop() {
  const mix = new Mix(LOOP * 3 + secs(3));
  const at = (copy, bar, step, swing = 0) =>
    Math.round(copy * LOOP + (bar * 16 + step) * S16 + (step % 2 === 1 ? swing * S16 : 0));

  const chords = [
    { root: 41, voicing: [56, 60, 63, 67] }, // Fm9
    { root: 37, voicing: [53, 56, 60, 63] }, // Dbmaj9
    { root: 39, voicing: [55, 58, 63, 65] }, // Eb(add9)
    { root: 36, voicing: [55, 58, 62, 63] }, // Cm9
  ];
  const keyHits = [[0, 3, 0.9], [3, 3, 0.68], [7, 2, 0.74], [10, 5, 0.85], [18, 2, 0.7], [22, 4, 0.85], [27, 3, 0.7], [30, 2, 0.58]];
  const logA = [[0, 0, 3, 1], [3, 0, 2, 0.72], [6, 12, 2, 0.8], [10, 0, 3, 0.9], [13, 7, 2, 0.7], [18, 0, 2, 0.8], [22, 3, 2, 0.75], [24, 0, 4, 1], [28, 7, 2, 0.75], [30, 10, 2, 0.7]];
  const logB = [[0, 0, 2, 1], [2, 12, 2, 0.7], [6, 0, 3, 0.85], [9, 7, 2, 0.75], [12, 12, 3, 0.8], [16, 0, 3, 0.95], [19, 3, 2, 0.7], [22, 5, 2, 0.75], [24, 0, 3, 1], [27, 7, 2, 0.7], [30, 12, 2, 0.75]];
  const melody = [
    [[72, 0, 2], [75, 2, 2], [77, 4, 6], [75, 10, 2], [72, 12, 4], [68, 16, 6], [70, 24, 2], [72, 26, 6]],
    [[77, 0, 4], [75, 4, 2], [72, 6, 4], [68, 10, 6], [72, 20, 2], [70, 22, 8]],
    [[75, 0, 2], [77, 2, 2], [79, 4, 6], [77, 10, 2], [75, 12, 4], [72, 16, 8], [70, 26, 4]],
    [[72, 0, 4], [70, 4, 2], [67, 6, 6], [70, 16, 2], [72, 18, 10]],
  ];

  for (let copy = 0; copy < 3; copy++) {
    for (let pair = 0; pair < BARS / 2; pair++) {
      const bar = pair * 2;
      const B = bar >= 8; // second half: fuller groove + melody
      const chord = chords[pair % 4];
      // chords
      mix.put(at(copy, bar, 0), pad(chord.voicing.map((m) => mtof(m - 12)), (32 * S16) / SR - 0.1), { gain: 0.022, send: 0.5 });
      for (const [step, len, vel] of keyHits) {
        for (const m of chord.voicing) {
          mix.put(at(copy, bar, step, 0.08), keys(mtof(m), (len * S16) / SR, vel), { gain: 0.085, pan: (m - 61) / 14, send: 0.28 });
        }
      }
      // log drum
      for (const [step, semis, len, vel] of B ? logB : logA) {
        mix.put(at(copy, bar, step, 0.08), logDrum(mtof(chord.root + semis), (len * S16) / SR, vel), { gain: 0.36 });
      }
      // melody (second half only)
      if (B) {
        for (const [m, step, len] of melody[pair % 4]) {
          mix.put(at(copy, bar, step, 0.08), lead(mtof(m), (len * S16) / SR, 0.9), { gain: 0.06, pan: 0.15, send: 0.55 });
        }
      }
      // drums, two bars at a time
      for (const b of [bar, bar + 1]) {
        for (let beat = 0; beat < 4; beat++) mix.put(at(copy, b, beat * 4), kick(beat === 0 ? 1 : 0.8), { gain: 0.5 });
        for (let s = 0; s < 16; s++) {
          const vel = [0.45, 0.3, 0.85, 0.35][s % 4] + (B ? 0.1 : 0);
          mix.put(at(copy, b, s, 0.16), shaker(vel), { gain: 0.16, pan: 0.35 });
        }
        for (const s of B ? [2, 6, 10, 14] : [6, 14]) mix.put(at(copy, b, s, 0.16), openHat(0.6), { gain: 0.11, pan: -0.35 });
        for (const s of [4, 12]) mix.put(at(copy, b, s), clap(0.9), { gain: 0.3, send: 0.3 });
        const woodSteps = B ? [[1, 1250], [3, 900], [9, 1250], [11, 900], [15, 1250]] : [[3, 900], [11, 900]];
        for (const [s, f] of woodSteps) mix.put(at(copy, b, s, 0.16), wood(f, 0.7), { gain: 0.12, pan: f > 1000 ? -0.5 : 0.5, send: 0.2 });
      }
    }
  }

  const [L3, R3] = mix.render(0.3);
  // The middle copy carries the previous copy's tails and reverb, so it loops seamlessly.
  const P = secs(LOOP_PAD);
  const L = new Float32Array(LOOP + 2 * P), R = new Float32Array(LOOP + 2 * P);
  for (let i = 0; i < L.length; i++) {
    const src = LOOP + ((((i - P) % LOOP) + LOOP) % LOOP);
    L[i] = L3[src]; R[i] = R3[src];
  }
  return finish(L, R);
}

/* ---------- the intro sting (timed to the 9 s logo video) ---------- */

function renderSting() {
  const mix = new Mix(secs(10.6));

  // 0.0 s — whoosh into the bright fly-in
  {
    const n = secs(0.75);
    const x = Float32Array.from({ length: n }, noise);
    const sw = svf(x, (i) => 7000 * (400 / 7000) ** (i / n), 1.6, "bp");
    const l = new Float32Array(n), r = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i / SR, e = Math.min(1, t / 0.34) ** 2 * (t > 0.36 ? Math.exp(-(t - 0.36) / 0.12) : 1);
      const p = -0.8 + 1.6 * (i / n);
      l[i] = sw[i] * e * Math.cos(((p + 1) * Math.PI) / 4);
      r[i] = sw[i] * e * Math.sin(((p + 1) * Math.PI) / 4);
    }
    mix.put(0, [l, r], { gain: 0.9, send: 0.25 });
  }

  // 0.38 s — first impact
  const boom = (from, to, drop, decay, len) => {
    const n = secs(len), out = new Float32Array(n);
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      ph += (TAU * (to + (from - to) * Math.exp(-t / drop))) / SR;
      out[i] = Math.tanh(1.4 * Math.sin(ph) * env(t, 0.002, decay));
    }
    return out;
  };
  const crash = (decay, hp) =>
    biquad(Float32Array.from({ length: secs(decay * 4) }, (_, i) => noise() * env(i / SR, 0.002, decay)), "hp", hp);
  mix.put(secs(0.38), boom(70, 34, 0.18, 0.55, 1.8), { gain: 0.8 });
  mix.put(secs(0.38), bell(196, 1, 1.5), { gain: 0.16, send: 0.5 });
  mix.put(secs(0.38), crash(0.7, 2500), { gain: 0.2, send: 0.4 });

  // 0.9 → 2.86 s — riser into the logo lock
  {
    const start = 0.9, end = 2.86, n = secs(end - start);
    const x = Float32Array.from({ length: n }, noise);
    const swept = svf(x, (i) => 250 * (9000 / 250) ** ((i / n) ** 1.5), 1.2, "lp");
    const hiss = biquad(Float32Array.from({ length: n }, noise), "hp", 4000);
    const l = new Float32Array(n), r = new Float32Array(n);
    let phL = 0, phR = 0;
    for (let i = 0; i < n; i++) {
      const u = i / n, t = i / SR;
      const f = mtof(41) * 2 ** (2 * u ** 1.3) * (1 + 0.006 * u * Math.sin(TAU * 6 * t));
      phL += (TAU * f * 2 ** (-8 / 1200)) / SR;
      phR += (TAU * f * 2 ** (8 / 1200)) / SR;
      const saw = (ph) => Math.sin(ph) + Math.sin(2 * ph) / 2 + Math.sin(3 * ph) / 3 + Math.sin(4 * ph) / 4;
      const fade = Math.min(1, (n - i) / secs(0.008));
      const common = (swept[i] * (0.05 + 0.6 * u ** 2.2) + hiss[i] * 0.3 * u ** 3) * fade;
      l[i] = common + 0.2 * u ** 2 * saw(phL) * fade;
      r[i] = common + 0.2 * u ** 2 * saw(phR) * fade;
    }
    mix.put(secs(start), [l, r], { gain: 0.8, send: 0.2 });
  }

  // 2.92 s — the logo locks in: sub drop, golden chord, sparkle
  const LOCK = secs(2.92);
  mix.put(LOCK, boom(120, mtof(29), 0.04, 1.1, 4), { gain: 1 });
  mix.put(LOCK, kick(1), { gain: 0.6 });
  for (const m of [53, 60, 63, 67, 68, 72]) {
    mix.put(LOCK, keys(mtof(m), 2.6, 0.95, 2.2), { gain: 0.11, pan: (m - 63) / 12, send: 0.45 });
  }
  mix.put(LOCK, crash(1.5, 3000), { gain: 0.24, send: 0.45 });
  [84, 87, 89, 91, 96].forEach((m, k) => {
    mix.put(LOCK + secs(0.14 + k * 0.2), bell(mtof(m), 0.8, 0.9), { gain: 0.05, pan: k % 2 ? 0.6 : -0.6, send: 0.7 });
  });

  // 3.0 → 8.8 s — warm drone under the held logo
  {
    const drone = pad([41, 53, 56, 60, 63].map(mtof), 4.6, 1.4, 0.9);
    mix.put(secs(3.0), drone, { gain: 0.03, send: 0.5 });
  }

  // 7.3 → 8.98 s — reverse swell that lands on the music's first downbeat at 9 s
  {
    const start = 7.3, n = secs(8.98 - start);
    const x = Float32Array.from({ length: n }, noise);
    const sw = svf(x, (i) => 300 * (7000 / 300) ** (i / n), 0.9, "lp");
    const out = new Float32Array(n);
    for (let i = 0; i < n; i++) out[i] = sw[i] * (i / n) ** 2.6 * Math.min(1, (n - i) / secs(0.006));
    mix.put(secs(start), out, { gain: 0.5, send: 0.15 });
  }

  const [L, R] = mix.render(0.35);
  // gentle fade on the tail that overlaps the music
  for (let i = secs(9.4); i < L.length; i++) {
    const g = Math.max(0, 1 - (i - secs(9.4)) / secs(1.2));
    L[i] *= g; R[i] *= g;
  }
  return finish(L, R);
}

const outDir = new URL("../public/audio/", import.meta.url).pathname;
mkdirSync(outDir, { recursive: true });

const loop = renderLoop();
writeMp3(join(outDir, "amapiano-loop.mp3"), loop.L, loop.R);
console.log(`amapiano-loop.mp3  ${(loop.L.length / SR).toFixed(3)} s (loop ${(LOOP / SR).toFixed(4)} s)  RMS ${loop.rmsDb.toFixed(1)} dBFS`);

const sting = renderSting();
writeMp3(join(outDir, "intro-sting.mp3"), sting.L, sting.R);
console.log(`intro-sting.mp3    ${(sting.L.length / SR).toFixed(3)} s  RMS ${sting.rmsDb.toFixed(1)} dBFS`);
