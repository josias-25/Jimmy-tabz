"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { EASE } from "@/lib/motion";
import { EVENT_TYPES, GENRES } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const inputCls =
  "w-full rounded-lg border border-zinc-700 bg-night/70 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-[border-color,box-shadow,background-color] duration-300 hover:border-zinc-500 focus:border-rose-500 focus:bg-night focus:shadow-[0_0_0_4px_rgba(225,29,72,0.15)] focus:outline-none";

function Field({
  label,
  htmlFor,
  required,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
        {label} {required && <span className="text-rose-500" aria-hidden>*</span>}
      </label>
      {children}
    </div>
  );
}

export default function Booking() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const successHeading = useRef<HTMLHeadingElement>(null);

  // After sending, move focus to the confirmation so it is announced and
  // keyboard users are not left on a button that no longer exists.
  useEffect(() => {
    if (status === "success") successHeading.current?.focus({ preventScroll: true });
  }, [status]);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong. Please try again.");
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  return (
    <section id="booking" className="section-tint relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-rose-800/10 blur-[130px]" aria-hidden />
      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-violet-800/10 blur-[130px]" aria-hidden />

      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          kicker="Booking"
          title="Bring the Energy to Your Event"
          intro="Tell us about your event, and DJ Jimmy Tabz will help create the right experience for your guests."
        />

        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="rounded-2xl border border-emerald-700/50 bg-emerald-950/30 p-10 text-center"
            role="status"
          >
            <svg viewBox="0 0 52 52" className="mx-auto h-16 w-16" aria-hidden>
              <motion.circle
                cx="26" cy="26" r="24" fill="none" stroke="#34d399" strokeWidth="2"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.7, ease: EASE }}
              />
              <motion.path
                d="M15 27l7 7 15-16" fill="none" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.45, ease: EASE, delay: 0.55 }}
              />
            </svg>
            <h3 ref={successHeading} tabIndex={-1} className="font-display mt-5 text-3xl tracking-wide text-white outline-none">
              Request Received!
            </h3>
            <p className="mx-auto mt-4 max-w-md text-zinc-300">
              Thank you for reaching out. DJ Jimmy Tabz will review your event details and get back to you shortly to
              confirm availability and discuss how to make your event unforgettable.
            </p>
            <button
              onClick={() => setStatus("idle")}
              className="btn btn-ghost btn-md mt-8"
            >
              Submit Another Request
            </button>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            onSubmit={onSubmit}
            className="rounded-2xl border border-zinc-800 bg-panel/80 p-7 backdrop-blur sm:p-10"
            noValidate={false}
          >
            {/* honeypot — hidden from real users, catches bots */}
            <div className="absolute -left-[9999px] top-auto" aria-hidden>
              <label htmlFor="company">Company</label>
              <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Full Name" htmlFor="name" required>
                <input id="name" name="name" type="text" required autoComplete="name" placeholder="Your full name" className={inputCls} />
              </Field>
              <Field label="Email" htmlFor="email" required>
                <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={inputCls} />
              </Field>
              <Field label="Phone Number" htmlFor="phone" required>
                <input id="phone" name="phone" type="tel" required autoComplete="tel" placeholder="(555) 555-5555" className={inputCls} />
              </Field>
              <Field label="Event Type" htmlFor="eventType" required>
                <select id="eventType" name="eventType" required className={inputCls} defaultValue="">
                  <option value="" disabled>
                    Select event type…
                  </option>
                  {EVENT_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Event Date" htmlFor="date" required>
                <input id="date" name="date" type="date" required className={inputCls} />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Start Time" htmlFor="startTime" required>
                  <input id="startTime" name="startTime" type="time" required className={inputCls} />
                </Field>
                <Field label="End Time" htmlFor="endTime" required>
                  <input id="endTime" name="endTime" type="time" required className={inputCls} />
                </Field>
              </div>
              <Field label="Venue Name" htmlFor="venue">
                <input id="venue" name="venue" type="text" placeholder="Venue or 'TBD'" className={inputCls} />
              </Field>
              <Field label="Event Location" htmlFor="location" required>
                <input id="location" name="location" type="text" required placeholder="City, State" className={inputCls} />
              </Field>
              <Field label="Expected Number of Guests" htmlFor="guests">
                <input id="guests" name="guests" type="number" min="1" max="100000" placeholder="e.g. 150" className={inputCls} />
              </Field>
              <Field label="Estimated Budget" htmlFor="budget">
                <select id="budget" name="budget" className={inputCls} defaultValue="">
                  <option value="">Prefer not to say</option>
                  <option>Under $500</option>
                  <option>$500 – $1,000</option>
                  <option>$1,000 – $2,500</option>
                  <option>$2,500 – $5,000</option>
                  <option>$5,000+</option>
                </select>
              </Field>
            </div>

            <fieldset className="mt-6">
              <legend className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                Preferred Music Genres
              </legend>
              <div className="flex flex-wrap gap-2">
                {GENRES.map((g) => (
                  <label
                    key={g.name}
                    className="cursor-pointer select-none rounded-full border border-zinc-700 px-4 py-2 text-xs text-zinc-300 transition-[border-color,background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:border-zinc-500 active:scale-95 has-[:checked]:border-rose-500 has-[:checked]:bg-rose-600/20 has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan-400"
                  >
                    <input type="checkbox" name="genres" value={g.name} className="sr-only" />
                    {g.name}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-6 grid gap-5">
              <Field label="Equipment Requirements" htmlFor="equipment">
                <select id="equipment" name="equipment" className={inputCls} defaultValue="">
                  <option value="">Not sure yet</option>
                  <option>Full sound & lighting needed</option>
                  <option>Sound system only</option>
                  <option>Lighting only</option>
                  <option>Venue provides everything</option>
                </select>
              </Field>
              <Field label="Additional Event Details" htmlFor="details">
                <textarea
                  id="details"
                  name="details"
                  rows={4}
                  placeholder="Special moments, must-play songs, cultural traditions, timeline notes — anything that helps plan your event."
                  className={inputCls}
                />
              </Field>
            </div>

            {status === "error" && (
              <p role="alert" className="mt-5 rounded-lg border border-rose-800 bg-rose-950/40 px-4 py-3 text-sm text-rose-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "sending"}
              className="btn btn-primary btn-lg mt-8 w-full"
            >
              {status === "sending" ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden />
                  Sending…
                </>
              ) : (
                <>
                  Request DJ Availability <span className="nudge" aria-hidden>→</span>
                </>
              )}
            </button>
            <p className="mt-4 text-center text-[11px] text-zinc-600">
              Your information is used only to respond to your booking request and is never shared or sold.
            </p>
          </motion.form>
        )}
      </div>
    </section>
  );
}
