"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Sound stays off until the visitor deliberately enables it.
 * When enabled, a soft synthesized club-style pulse plays via WebAudio —
 * no autoplay, no loud samples, fully generated (no copyrighted audio).
 */
export default function SoundToggle() {
  const [on, setOn] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    return () => {
      nodesRef.current?.stop();
      ctxRef.current?.close().catch(() => {});
    };
  }, []);

  const start = () => {
    const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctx) return;
    const ctx = ctxRef.current ?? new Ctx();
    ctxRef.current = ctx;
    ctx.resume();

    const master = ctx.createGain();
    master.gain.value = 0.05; // deliberately quiet
    master.connect(ctx.destination);

    // Deep pulse (kick-ish sine thump at ~124 BPM)
    const interval = 60 / 124;
    let running = true;
    const scheduleKick = (time: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(120, time);
      osc.frequency.exponentialRampToValueAtTime(42, time + 0.12);
      gain.gain.setValueAtTime(1, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.28);
      osc.connect(gain).connect(master);
      osc.start(time);
      osc.stop(time + 0.3);
    };
    let next = ctx.currentTime + 0.1;
    const tick = () => {
      if (!running) return;
      while (next < ctx.currentTime + 0.5) {
        scheduleKick(next);
        next += interval;
      }
      timer = window.setTimeout(tick, 120);
    };
    let timer = window.setTimeout(tick, 0);

    // Airy pad
    const pad = ctx.createOscillator();
    const padGain = ctx.createGain();
    pad.type = "sawtooth";
    pad.frequency.value = 55;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 240;
    padGain.gain.value = 0.35;
    pad.connect(filter).connect(padGain).connect(master);
    pad.start();

    nodesRef.current = {
      stop: () => {
        running = false;
        clearTimeout(timer);
        try {
          pad.stop();
        } catch {}
        master.disconnect();
      },
    };
  };

  const toggle = () => {
    if (on) {
      nodesRef.current?.stop();
      nodesRef.current = null;
      setOn(false);
    } else {
      start();
      setOn(true);
    }
  };

  return (
    <button
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? "Turn ambient sound off" : "Turn ambient sound on"}
      title={on ? "Sound: on" : "Sound: off"}
      className={`flex h-10 w-10 items-center justify-center rounded-full border transition ${
        on
          ? "border-rose-500 text-rose-400 shadow-glow"
          : "border-zinc-700 text-zinc-500 hover:border-zinc-500 hover:text-zinc-300"
      }`}
    >
      {on ? (
        <span className="flex h-4 items-end gap-[2px]" aria-hidden>
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="eq-bar w-[3px] rounded-sm bg-rose-500"
              style={{ height: "100%", animationDelay: `${i * 150}ms` }}
            />
          ))}
        </span>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <path d="M11 5 6 9H2v6h4l5 4V5z" />
          <line x1="23" y1="9" x2="17" y2="15" />
          <line x1="17" y1="9" x2="23" y2="15" />
        </svg>
      )}
    </button>
  );
}
