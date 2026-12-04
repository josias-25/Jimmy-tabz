"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion/Reveal";
import { EASE } from "@/lib/motion";
import { EVENT_TYPES } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const inputCls =
  "w-full rounded-lg border border-zinc-700 bg-night/70 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-[border-color,box-shadow,background-color] duration-300 hover:border-zinc-500 focus:border-rose-500 focus:bg-night focus:shadow-[0_0_0_4px_rgba(225,29,72,0.15)] focus:outline-none";
const labelCls = "mb-1.5 block text-[13px] font-medium text-white/70";
const MAX = 1500;
const WORDS = ["", "Poor", "Fair", "Good", "Great", "Amazing"];

function Star({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-9 w-9" aria-hidden>
      <path
        d="M12 2.8l2.75 5.82 6.35.78-4.68 4.37 1.2 6.29L12 16.97l-5.62 3.09 1.2-6.29L2.9 9.4l6.35-.78z"
        fill={filled ? "#ffb347" : "transparent"}
        stroke={filled ? "#ffb347" : "rgba(255,255,255,0.35)"}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * "What clients will say": a form for clients to leave a review. Reviews are
 * emailed to Jimmy (/api/review) and only appear on the site if he adds them.
 */
export default function Testimonials() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [chars, setChars] = useState(0);
  const [sentName, setSentName] = useState("");
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") done.current?.focus({ preventScroll: true });
  }, [status]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (!rating) {
      setStatus("error");
      setError("Please choose a star rating.");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, rating }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
      setSentName(String(data.name ?? "").split(" ")[0]);
      setStatus("success");
      form.reset();
      setRating(0);
      setChars(0);
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  const shown = hover || rating;

  return (
    <section id="testimonials" className="frame relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-24 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-[#ff7a4c]/10 blur-[120px]" aria-hidden />
      <div className="relative mx-auto max-w-2xl px-6">
        <SectionHeading
          kicker="Reviews"
          title="What clients will say"
          intro="Had DJ Jimmy Tabz at your wedding, party or event? Leave a review and tell others how the night went."
        />

        <Reveal>
          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: EASE }}
              className="rounded-2xl border border-white/10 bg-panel p-10 text-center"
              role="status"
            >
              <div className="flex justify-center gap-1" aria-hidden>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} filled />
                ))}
              </div>
              <h3 ref={done} tabIndex={-1} className="mt-5 text-2xl font-semibold tracking-[-0.02em] text-white outline-none">
                Thank you{sentName ? `, ${sentName}` : ""}!
              </h3>
              <p className="mx-auto mt-2 max-w-md text-white/60">
                Your review is on its way to Jimmy. It means a lot to a working DJ.
              </p>
              <button type="button" onClick={() => setStatus("idle")} className="btn btn-ghost btn-sm mt-6">
                Write another review
              </button>
            </motion.div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="rounded-2xl border border-white/10 bg-panel p-6 sm:p-8">
              {/* honeypot */}
              <div className="hidden" aria-hidden>
                <label htmlFor="review-company">Company</label>
                <input id="review-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <fieldset>
                <legend className={labelCls}>
                  Your rating <span className="text-rose-500" aria-hidden>*</span>
                </legend>
                <div className="flex items-center gap-3">
                  <div className="flex" role="radiogroup" aria-label="Star rating" onMouseLeave={() => setHover(0)}>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <label
                        key={i}
                        className="cursor-pointer rounded-md p-0.5 transition-transform duration-200 hover:scale-110 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-[#ffb48c]"
                        onMouseEnter={() => setHover(i)}
                      >
                        <input
                          type="radio"
                          name="rating-choice"
                          value={i}
                          checked={rating === i}
                          onChange={() => {
                            setRating(i);
                            if (status === "error") setStatus("idle");
                          }}
                          className="sr-only"
                          aria-label={`${i} star${i > 1 ? "s" : ""}`}
                        />
                        <Star filled={i <= shown} />
                      </label>
                    ))}
                  </div>
                  <span className="text-sm text-white/60" aria-live="polite">
                    {shown ? WORDS[shown] : "Tap a star"}
                  </span>
                </div>
              </fieldset>

              <div className="mt-6">
                <label htmlFor="review-text" className={labelCls}>
                  Your review <span className="text-rose-500" aria-hidden>*</span>
                </label>
                <textarea
                  id="review-text"
                  name="review"
                  required
                  rows={5}
                  maxLength={MAX}
                  onChange={(e) => setChars(e.target.value.length)}
                  placeholder="How was the music? How did the crowd react? Would you book Jimmy again?"
                  className={`${inputCls} resize-y`}
                />
                <p className="mt-1 text-right text-[11px] text-white/35">
                  {chars}/{MAX}
                </p>
              </div>

              <div className="mt-2 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="review-name" className={labelCls}>
                    Your name <span className="text-rose-500" aria-hidden>*</span>
                  </label>
                  <input id="review-name" name="name" type="text" required autoComplete="name" placeholder="First and last name" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="review-email" className={labelCls}>
                    Email <span className="font-normal text-white/40">(optional, not shown)</span>
                  </label>
                  <input id="review-email" name="email" type="email" autoComplete="email" placeholder="So Jimmy can say thanks" className={inputCls} />
                </div>
                <div>
                  <label htmlFor="review-event" className={labelCls}>
                    Type of event
                  </label>
                  <select id="review-event" name="eventType" defaultValue="" className={inputCls}>
                    <option value="">Choose one</option>
                    {EVENT_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="review-date" className={labelCls}>
                    When was it?
                  </label>
                  <input id="review-date" name="eventDate" type="month" className={`${inputCls} [color-scheme:dark]`} />
                </div>
              </div>

              <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm text-white/70">
                <input type="checkbox" name="publish" className="mt-0.5 h-4 w-4 shrink-0 accent-[#ff5a3c]" />
                <span>Jimmy may show my first name and this review on his website.</span>
              </label>

              {status === "error" && (
                <p className="mt-5 rounded-lg border border-rose-700/50 bg-rose-950/30 px-4 py-3 text-sm text-rose-200" role="alert">
                  {error}
                </p>
              )}

              <div className="mt-7 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-white/40">Reviews go to Jimmy first and are never posted automatically.</p>
                <button type="submit" disabled={status === "sending"} className="btn btn-primary btn-md min-w-[150px]">
                  {status === "sending" ? "Sending…" : "Send review"}
                </button>
              </div>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
