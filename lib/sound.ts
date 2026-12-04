"use client";

/**
 * Site audio: "Log-Drum Drop", one track for the intro and the whole site.
 *
 * Browsers only let a page make sound after the visitor has tapped, clicked
 * or pressed a key. So:
 *   - during the intro, the track starts just before its drop where the
 *     browser allows sound, timed so the drop hits as the logo locks in;
 *     otherwise the intro offers "Tap for sound";
 *   - when the intro ends the same playback carries on, easing down to
 *     background level, and loops for as long as the visitor stays;
 *   - with no intro (another page, a return visit, reduced motion), the track
 *     starts from the top, faded in, on the first tap/click/key press;
 *   - the navbar button stops and restarts it, and the choice is remembered;
 *   - the music pauses while the tab is hidden.
 */

import { useSyncExternalStore } from "react";

export const AUDIO = {
  track: "/audio/log-drum-drop.mp3",
  /** Where the track's drop lands (seconds into the file). */
  drop: 88.08,
  /** When, in the intro video, the gold logo locks into place. */
  logoLock: 2.92,
};
/** Track position at the intro video's first frame. */
const INTRO_START = AUDIO.drop - AUDIO.logoLock;

const LEVEL = { intro: 0.5, music: 0.3 };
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
let trackBuffer: Promise<AudioBuffer> | null = null;
let music: { src: AudioBufferSourceNode; gain: GainNode } | null = null;
let starting = false;
let introLevel = false; // playing at intro level, to be eased down when the intro ends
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

/** Fetch and decode the track once (decoding works before sound is allowed). */
function loadTrack() {
  const c = context();
  if (!c) return Promise.reject(new Error("no audio"));
  if (!trackBuffer) {
    trackBuffer = fetch(AUDIO.track)
      .then((r) => r.arrayBuffer())
      .then((data) => c.decodeAudioData(data));
    trackBuffer.catch(() => (trackBuffer = null));
  }
  return trackBuffer;
}

const running = () => ctx?.state === "running";

function rampTo(level: number, seconds: number) {
  if (!music || !ctx) return;
  const g = music.gain.gain;
  const t = ctx.currentTime;
  g.cancelScheduledValues(t);
  g.setValueAtTime(g.value, t);
  g.linearRampToValueAtTime(level, t + seconds);
}

/**
 * Start the track. `offset` may be a function so it is read at the moment
 * playback begins (the file may still have been loading).
 */
async function startTrack(opts: { offset: number | (() => number); level: number; fade: number }) {
  if (!state.enabled || music || starting) return;
  const c = context();
  if (!c || !master) return;
  starting = true;
  let buffer: AudioBuffer;
  try {
    buffer = await loadTrack();
  } catch {
    starting = false;
    return;
  }
  starting = false;
  if (!state.enabled || music) return;
  const src = c.createBufferSource();
  src.buffer = buffer;
  src.loop = true; // the whole track, back to the top when it ends
  const gain = c.createGain();
  const t = c.currentTime;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(opts.level, t + opts.fade);
  src.connect(gain).connect(master);
  const offset = typeof opts.offset === "function" ? opts.offset() : opts.offset;
  src.start(t, ((offset % buffer.duration) + buffer.duration) % buffer.duration);
  music = { src, gain };
  emit({ playing: true, blocked: false });
  // the intro finished while the file was still loading: go straight to background level
  if (introLevel && !introClock) {
    introLevel = false;
    rampTo(LEVEL.music, 1.5);
  }
}

/** Intro: start just before the drop, following the video's clock. */
function playIntro() {
  if (!introClock) return startTrack({ offset: 0, level: LEVEL.music, fade: 1.6 });
  introLevel = true;
  return startTrack({
    offset: () => INTRO_START + Math.max(0, introClock ? introClock() : 0),
    level: LEVEL.intro,
    fade: 0.12,
  });
}

function stopAll(fade = 0.5) {
  if (music && ctx) {
    rampTo(0, fade);
    try {
      music.src.stop(ctx.currentTime + fade + 0.05);
    } catch {}
  }
  music = null;
  introLevel = false;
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
    playIntro();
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
   * The intro calls this when its video starts. Plays the track with it if
   * the browser already allows sound; returns false when it is waiting for a tap.
   */
  async beginIntro(clock: () => number) {
    install();
    introClock = clock;
    if (!state.enabled) return true;
    const c = context();
    if (!c) return true;
    loadTrack().catch(() => {}); // start downloading now, so the drop isn't late
    // Already allowed (e.g. the visitor has used the site before)? Without
    // permission resume() never settles, so only wait briefly for it.
    if (c.state !== "running") {
      await Promise.race([c.resume().catch(() => {}), new Promise((r) => setTimeout(r, 200))]);
    }
    if (running()) {
      playIntro();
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
      playIntro();
    });
  },
  /** The intro has finished (or was skipped): ease the music down to background level. */
  endIntro(skipped: boolean) {
    introClock = null;
    emit({ blocked: false });
    if (introLevel) {
      introLevel = false;
      rampTo(LEVEL.music, skipped ? 0.8 : 2.5);
    }
  },
  /**
   * The intro is about to play again (the visitor clicked the name, so sound
   * is allowed): stop the music now, so it restarts in time with the clip.
   */
  prepareIntroReplay() {
    install();
    if (!state.enabled) return;
    const c = context();
    if (!c) return;
    c.resume().then(() => removeGestureListeners()).catch(() => {});
    if (music) stopAll(0.25);
  },
  /** Skip button: also counts as the visitor's first gesture. */
  skipIntro() {
    install();
    const wasIntro = introClock !== null;
    introClock = null;
    const c = context();
    if (!c || !state.enabled) return sound.endIntro(true);
    c.resume().then(() => {
      removeGestureListeners();
      sound.endIntro(true);
      // no music yet: skipping is the gesture that starts it — from the drop
      if (!music) startTrack({ offset: wasIntro ? AUDIO.drop : 0, level: LEVEL.music, fade: 0.6 });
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
      startTrack({ offset: 0, level: LEVEL.music, fade: 1.2 });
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
