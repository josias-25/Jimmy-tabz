"use client";

/**
 * Site audio: the intro sting and the Amapiano background loop.
 *
 * Browsers only let a page make sound after the visitor has tapped, clicked
 * or pressed a key. So:
 *   - during the intro, the sting plays straight away where the browser
 *     allows it; otherwise the intro offers "Tap for sound";
 *   - the music starts on the visitor's first tap/click/key press anywhere
 *     (or straight after the sting), fading in at background level;
 *   - the navbar button stops and restarts it, and the choice is remembered;
 *   - the music pauses while the tab is hidden.
 *
 * Both files are original renders from scripts/synth-audio.mjs.
 */

import { useSyncExternalStore } from "react";

export const AUDIO = {
  loop: "/audio/amapiano-loop.mp3",
  sting: "/audio/intro-sting.mp3",
  /** The loop file carries 0.25 s of wrap-around padding on each side. */
  loopPad: 0.25,
  loopLength: 1512000 / 44100, // 16 bars at 112 BPM
  /** The sting's last swell lands on the music's first downbeat here. */
  stingHandoff: 9,
};

const LEVEL = { music: 0.3, sting: 0.5 };
const PREF_KEY = "jt-sound";

type State = { enabled: boolean; playing: boolean; blocked: boolean };

let state: State = { enabled: true, playing: false, blocked: false };
const listeners = new Set<() => void>();
const emit = (patch: Partial<State>) => {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
};

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
const buffers = new Map<string, Promise<AudioBuffer>>();
let music: { src: AudioBufferSourceNode; gain: GainNode } | null = null;
let sting: { src: AudioBufferSourceNode; gain: GainNode } | null = null;
let musicTimer: ReturnType<typeof setTimeout> | null = null;
let introClock: (() => number) | null = null;
let installed = false;

function readPref() {
  try {
    return localStorage.getItem(PREF_KEY) !== "off";
  } catch {
    return true;
  }
}
function writePref(on: boolean) {
  try {
    localStorage.setItem(PREF_KEY, on ? "on" : "off");
  } catch {}
}

function context() {
  if (ctx) return ctx;
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  ctx = new Ctx();
  master = ctx.createGain();
  master.connect(ctx.destination);
  return ctx;
}

function load(url: string) {
  const c = context();
  if (!c) return Promise.reject(new Error("no audio"));
  let p = buffers.get(url);
  if (!p) {
    p = fetch(url)
      .then((r) => r.arrayBuffer())
      .then((data) => c.decodeAudioData(data));
    p.catch(() => buffers.delete(url));
    buffers.set(url, p);
  }
  return p;
}

const running = () => ctx?.state === "running";

function fadeOut(node: { src: AudioBufferSourceNode; gain: GainNode } | null, seconds: number) {
  if (!node || !ctx) return;
  const t = ctx.currentTime;
  node.gain.gain.cancelScheduledValues(t);
  node.gain.gain.setValueAtTime(node.gain.gain.value, t);
  node.gain.gain.linearRampToValueAtTime(0, t + seconds);
  try {
    node.src.stop(t + seconds + 0.05);
  } catch {}
}

/** Start the loop at `when` (context time), fading in over `fade` seconds. */
async function startMusic(fade = 1.6, when?: number) {
  if (!state.enabled || music) return;
  const c = context();
  if (!c || !master) return;
  let buffer: AudioBuffer;
  try {
    buffer = await load(AUDIO.loop);
  } catch {
    return;
  }
  if (!state.enabled || music) return;
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  // Any start inside the padding loops seamlessly, whatever the decoder trimmed.
  src.loopStart = AUDIO.loopPad;
  src.loopEnd = AUDIO.loopPad + AUDIO.loopLength;
  const gain = c.createGain();
  const at = Math.max(c.currentTime, when ?? 0);
  gain.gain.setValueAtTime(0, at);
  gain.gain.linearRampToValueAtTime(LEVEL.music, at + fade);
  src.connect(gain).connect(master);
  src.start(at, AUDIO.loopPad);
  music = { src, gain };
  emit({ playing: true, blocked: false });
}

/** Play the sting from `offset` seconds (to match the intro video), then hand over to the music. */
async function playIntro(offset: number) {
  if (!state.enabled || sting || music) return;
  const c = context();
  if (!c || !master) return;
  let buffer: AudioBuffer;
  try {
    buffer = await load(AUDIO.sting);
  } catch {
    return startMusic();
  }
  if (!state.enabled || sting || music) return;
  // Loading took time: catch up with the video's clock.
  const at = Math.min(Math.max(0, introClock ? introClock() : offset), AUDIO.stingHandoff - 0.5);
  const src = c.createBufferSource();
  src.buffer = buffer;
  const gain = c.createGain();
  gain.gain.value = LEVEL.sting;
  src.connect(gain).connect(master);
  src.start(c.currentTime, at);
  src.onended = () => {
    if (sting?.src === src) sting = null;
  };
  sting = { src, gain };
  emit({ playing: true, blocked: false });
  load(AUDIO.loop).catch(() => {});
  const handoff = c.currentTime + (AUDIO.stingHandoff - at);
  // Schedule the loop's first downbeat exactly where the sting's swell lands.
  musicTimer = setTimeout(() => {
    musicTimer = null;
    startMusic(0.05, handoff);
  }, Math.max(0, (AUDIO.stingHandoff - at - 1.5) * 1000));
}

function stopAll(fade = 0.5) {
  if (musicTimer) clearTimeout(musicTimer);
  musicTimer = null;
  fadeOut(music, fade);
  fadeOut(sting, fade);
  music = null;
  sting = null;
  emit({ playing: false });
}

/** First tap/click/key press anywhere: the browser now allows sound. */
function onGesture(e: Event) {
  if (!state.enabled) return;
  // Sound controls handle their own clicks.
  if ((e.target as Element | null)?.closest?.("[data-sound-control]")) return;
  const c = context();
  if (!c) return;
  c.resume().then(() => {
    if (!running()) return;
    removeGestureListeners();
    if (introClock) playIntro(introClock());
    else startMusic();
  });
}

const GESTURES = ["pointerdown", "keydown", "touchend"] as const;
function removeGestureListeners() {
  GESTURES.forEach((t) => window.removeEventListener(t, onGesture, true));
}

function install() {
  if (installed || typeof window === "undefined") return;
  installed = true;
  state = { ...state, enabled: readPref() };
  GESTURES.forEach((t) => window.addEventListener(t, onGesture, true));
  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) ctx.suspend().catch(() => {});
    else if (state.enabled && state.playing) ctx.resume().catch(() => {});
  });
}

export const sound = {
  /**
   * The intro calls this when its video starts. Plays the sting if the browser
   * already allows sound; returns false when it is waiting for a tap.
   */
  async beginIntro(clock: () => number) {
    install();
    introClock = clock;
    if (!state.enabled) return true;
    const c = context();
    if (!c) return true;
    // Already allowed (e.g. the visitor has used the site before)? Without
    // permission resume() never settles, so only wait briefly for it.
    if (c.state !== "running") {
      await Promise.race([c.resume().catch(() => {}), new Promise((r) => setTimeout(r, 200))]);
    }
    if (running()) {
      playIntro(clock());
      return true;
    }
    emit({ blocked: true });
    return false;
  },
  /** "Tap for sound" on the intro. Runs inside the tap, so the browser allows it. */
  enableDuringIntro() {
    install();
    if (!state.enabled) {
      writePref(true);
      emit({ enabled: true });
    }
    const c = context();
    if (!c) return;
    c.resume().then(() => {
      removeGestureListeners();
      playIntro(introClock ? introClock() : 0);
    });
  },
  /** The intro has finished (or was skipped): go straight to the music. */
  endIntro(skipped: boolean) {
    introClock = null;
    emit({ blocked: false });
    if (!state.enabled || !ctx || !running()) return;
    if (skipped && sting) {
      if (musicTimer) clearTimeout(musicTimer);
      musicTimer = null;
      fadeOut(sting, 0.35);
      sting = null;
      startMusic(1);
    }
  },
  /** Skip button: also counts as the visitor's first gesture. */
  skipIntro() {
    install();
    introClock = null;
    const c = context();
    if (!c || !state.enabled) return sound.endIntro(true);
    c.resume().then(() => {
      removeGestureListeners();
      sound.endIntro(true);
      if (!sting) startMusic(1);
    });
  },
  /** Navbar button. */
  toggle() {
    install();
    if (state.playing) {
      writePref(false);
      emit({ enabled: false });
      stopAll(0.6);
      return;
    }
    writePref(true);
    emit({ enabled: true });
    const c = context();
    if (!c) return;
    c.resume().then(() => {
      removeGestureListeners();
      startMusic(1.2);
    });
  },
  install,
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  getState: () => state,
};

const SERVER_STATE: State = { enabled: true, playing: false, blocked: false };

export function useSound() {
  return useSyncExternalStore(sound.subscribe, sound.getState, () => SERVER_STATE);
}
