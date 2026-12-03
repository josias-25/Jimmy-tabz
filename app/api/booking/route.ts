import { NextResponse } from "next/server";
import { z } from "zod";
import { bookingText, notifyBooking, type BookingRequest } from "@/lib/notify";
import { SITE } from "@/lib/site";

/**
 * Booking request endpoint.
 *
 * Spam protection: honeypot field + light per-IP rate limiting.
 * Delivery: see lib/notify.ts — an email to Jimmy (required on the live
 * site) plus an optional phone push. If the email can't go out, the customer
 * is told so and given the phone number; in development, without email
 * settings, the request is printed to the terminal instead.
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
  const booking: BookingRequest = { ...data, genres };

  const result = await notifyBooking(booking);

  if (!result.emailed) {
    // In development, without email settings, print the request so it can be checked.
    if (result.reason === "email-not-configured" && process.env.NODE_ENV !== "production") {
      console.log(bookingText(booking));
      return NextResponse.json({ ok: true });
    }
    // On the live site the customer must never see "sent" for a request Jimmy won't get.
    console.error("Booking notification failed:", result.reason);
    return NextResponse.json(
      {
        error: `We couldn't send your request right now. Please call or text ${SITE.phoneDisplay} and we'll get you booked.`,
      },
      { status: 503 }
    );
  }

  return NextResponse.json({ ok: true });
}
