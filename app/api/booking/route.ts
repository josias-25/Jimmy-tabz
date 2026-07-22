import { NextResponse } from "next/server";
import { z } from "zod";

/**
 * Booking request endpoint.
 *
 * Spam protection: honeypot field + light per-IP rate limiting.
 * Delivery: if RESEND_API_KEY and BOOKING_EMAIL env vars are set, the
 * request is emailed via Resend's REST API. Otherwise it is logged so the
 * endpoint still works in development and the client gets a clean success.
 */

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name.").max(120),
  email: z.string().email("Please enter a valid email address.").max(200),
  phone: z.string().min(7, "Please enter a valid phone number.").max(30),
  eventType: z.string().min(1, "Please choose an event type.").max(60),
  date: z.string().min(1, "Please choose an event date."),
  startTime: z.string().min(1).max(10),
  endTime: z.string().min(1).max(10),
  venue: z.string().max(200).optional().or(z.literal("")),
  location: z.string().min(2, "Please enter the event location.").max(200),
  guests: z.string().max(10).optional().or(z.literal("")),
  genres: z.union([z.string(), z.array(z.string())]).optional(),
  equipment: z.string().max(120).optional().or(z.literal("")),
  budget: z.string().max(60).optional().or(z.literal("")),
  details: z.string().max(4000).optional().or(z.literal("")),
  company: z.string().max(0, "Invalid submission.").optional().or(z.literal("")), // honeypot
});

// naive in-memory rate limit (per server instance)
const hits = new Map<string, { count: number; ts: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.ts > WINDOW_MS) {
    hits.set(ip, { count: 1, ts: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json(
      { error: first?.message ?? "Please check the form and try again." },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Honeypot filled → pretend success, drop silently.
  if (data.company) {
    return NextResponse.json({ ok: true });
  }

  const genres = Array.isArray(data.genres) ? data.genres.join(", ") : data.genres ?? "";

  const summary = [
    `New booking request — DJ Jimmy Tabz`,
    ``,
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Event type: ${data.eventType}`,
    `Date: ${data.date}`,
    `Time: ${data.startTime} – ${data.endTime}`,
    `Venue: ${data.venue || "—"}`,
    `Location: ${data.location}`,
    `Guests: ${data.guests || "—"}`,
    `Genres: ${genres || "—"}`,
    `Equipment: ${data.equipment || "—"}`,
    `Budget: ${data.budget || "—"}`,
    ``,
    `Details:`,
    data.details || "—",
  ].join("\n");

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_EMAIL;

  if (apiKey && to) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.BOOKING_FROM ?? "bookings@djjimmytabz.com",
          to: [to],
          reply_to: data.email,
          subject: `Booking request: ${data.eventType} on ${data.date} — ${data.name}`,
          text: summary,
        }),
      });
      if (!res.ok) {
        console.error("Resend error:", await res.text());
        return NextResponse.json(
          { error: "We couldn't send your request right now. Please try again or call directly." },
          { status: 502 }
        );
      }
    } catch (err) {
      console.error("Booking email failed:", err);
      return NextResponse.json(
        { error: "We couldn't send your request right now. Please try again or call directly." },
        { status: 502 }
      );
    }
  } else {
    // Email service not configured — log so requests aren't lost in dev.
    console.log(summary);
  }

  return NextResponse.json({ ok: true });
}
