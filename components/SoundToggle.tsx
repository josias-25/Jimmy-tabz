"use client";

import { useEffect } from "react";
import { sound, useSound } from "@/lib/sound";

/**
 * Navbar music button. The Amapiano loop starts on the visitor's first
 * tap/click (browsers allow no sound before that); this stops and restarts it.
 */
export default function SoundToggle() {
  const { playing } = useSound();

  useEffect(() => sound.install(), []);

  return (
    <button
      type="button"
      data-sound-control
      onClick={() => sound.toggle()}
      aria-pressed={playing}
      aria-label={playing ? "Pause music" : "Play music"}
      title={playing ? "Music: on" : "Music: off"}
      className={`flex h-9 w-9 items-center justify-center rounded-lg backdrop-blur-[14px] transition-[background-color,color,box-shadow,transform] hover:-translate-y-0.5 active:scale-95 ${
        playing
          ? "bg-[rgba(255,122,76,0.18)] text-[#ffb48c] shadow-[inset_0_0_0_1px_rgba(255,143,98,0.5)]"
          : "bg-[rgba(150,150,150,0.22)] text-white/70 hover:bg-[rgba(150,150,150,0.34)] hover:text-white"
      }`}
    >
      {playing ? (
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
