import { NextResponse } from "next/server";
import { z } from "zod";
import { notifyReview, reviewText, type Review } from "@/lib/notify";
import { SITE } from "@/lib/site";

/**
 * Review submissions. Emailed to Jimmy (lib/notify.ts) and never published
 * automatically: he chooses which reviews to feature on the site.
 * Spam protection: honeypot field + light per-IP rate limiting.
 */

const reviewSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(80),
  email: z.string().trim().email("Please enter a valid email address.").max(200).optional().or(z.literal("")),
  eventType: z.string().max(60).optional().or(z.literal("")),
  eventDate: z.string().max(40).optional().or(z.literal("")), // "2026-06", or typed text where month pickers aren't supported
  rating: z.coerce.number().int().min(1, "Please choose a star rating.").max(5),
  review: z.string().trim().min(10, "Please write a few words about your event.").max(1500, "Please keep it under 1,500 characters."),
  publish: z.union([z.literal("on"), z.literal("true"), z.boolean()]).optional(),
  company: z.string().max(0, "Invalid submission.").optional().or(z.literal("")), // honeypot
});

const hits = new Map<string, { count: number; ts: number }>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;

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
    return NextResponse.json({ error: "Too many reviews from here. Please try again later." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Please check the form and try again." }, { status: 400 });
  }
  const data = parsed.data;
  if (data.company) return NextResponse.json({ ok: true }); // honeypot: drop quietly

  const review: Review = {
    name: data.name,
    email: data.email || undefined,
    eventType: data.eventType || undefined,
    eventDate: data.eventDate || undefined,
    rating: data.rating,
    review: data.review,
    publish: data.publish === true || data.publish === "on" || data.publish === "true",
  };

  const result = await notifyReview(review);
  if (!result.emailed) {
    if (result.reason === "email-not-configured" && process.env.NODE_ENV !== "production") {
      console.log(reviewText(review));
      return NextResponse.json({ ok: true });
    }
    console.error("Review notification failed:", result.reason);
    return NextResponse.json(
      { error: `We couldn't send your review right now. Please try again later, or text it to ${SITE.phoneDisplay}.` },
      { status: 503 }
    );
  }
  return NextResponse.json({ ok: true });
}
