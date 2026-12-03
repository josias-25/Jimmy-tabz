/**
 * Booking notifications for DJ Jimmy.
 *
 * 1. Email (required): sent through Resend. Every detail of the request goes
 *    to BOOKING_EMAIL; hitting "Reply" answers the customer directly.
 *    Without a domain of your own, leave BOOKING_FROM unset: Resend's shared
 *    sender (onboarding@resend.dev) delivers to the email address the Resend
 *    account was opened with, so BOOKING_EMAIL must be that address.
 *
 * 2. Phone push (optional): if NTFY_TOPIC is set, a short alert goes to the
 *    free ntfy app (Android / iPhone) subscribed to that topic. Topics on
 *    ntfy.sh are readable by anyone who knows the name, so the alert carries
 *    no name, phone number or email address — only the event type, date and
 *    town, and a reminder to check email. Use a long random topic name.
 */

export type BookingRequest = {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  date: string;
  startTime: string;
  endTime: string;
  venue?: string;
  location: string;
  guests?: string;
  genres: string;
  equipment?: string;
  budget?: string;
  details?: string;
};

export type NotifyResult = { emailed: boolean; pushed: boolean; reason?: string };

const RESEND_URL = "https://api.resend.com/emails";
const DEFAULT_FROM = "DJ Jimmy Tabz website <onboarding@resend.dev>";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** "2027-06-12" → "Sat, Jun 12, 2027" (falls back to the raw value). */
function prettyDate(iso: string) {
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

/** "18:30" → "6:30 PM" (falls back to the raw value). */
function prettyTime(t: string) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t);
  if (!m) return t;
  const h = Number(m[1]);
  return `${h % 12 || 12}:${m[2]} ${h < 12 ? "AM" : "PM"}`;
}

function rows(b: BookingRequest): [string, string][] {
  return [
    ["Name", b.name],
    ["Email", b.email],
    ["Phone", b.phone],
    ["Event type", b.eventType],
    ["Date", prettyDate(b.date)],
    ["Time", `${prettyTime(b.startTime)} – ${prettyTime(b.endTime)}`],
    ["Venue", b.venue || "—"],
    ["Location", b.location],
    ["Guests", b.guests || "—"],
    ["Genres", b.genres || "—"],
    ["Equipment", b.equipment || "—"],
    ["Budget", b.budget || "—"],
  ];
}

export function bookingText(b: BookingRequest) {
  return [
    "New booking request — DJ Jimmy Tabz website",
    "",
    ...rows(b).map(([k, v]) => `${k}: ${v}`),
    "",
    "Details:",
    b.details || "—",
    "",
    "Reply to this email to answer the customer directly.",
  ].join("\n");
}

function bookingHtml(b: BookingRequest) {
  const tel = b.phone.replace(/[^\d+]/g, "");
  const table = rows(b)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 14px 6px 0;color:#777;white-space:nowrap;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:6px 0;color:#111;font-weight:500">${esc(v)}</td></tr>`
    )
    .join("");
  return `<!doctype html><html><body style="margin:0;background:#f4f4f5;padding:24px 12px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">
<div style="max-width:560px;margin:0 auto;background:#fff;border-radius:14px;padding:24px">
<p style="margin:0 0 4px;color:#e8402f;font-size:13px;font-weight:600;letter-spacing:.04em;text-transform:uppercase">New booking request</p>
<h1 style="margin:0 0 18px;font-size:22px;color:#111">${esc(b.eventType)} · ${esc(prettyDate(b.date))}</h1>
<table style="border-collapse:collapse;font-size:15px;width:100%">${table}</table>
<p style="margin:18px 0 6px;color:#777;font-size:13px">Details</p>
<p style="margin:0;white-space:pre-wrap;color:#111;font-size:15px;line-height:1.5">${esc(b.details || "—")}</p>
<p style="margin:24px 0 0">
<a href="tel:${esc(tel)}" style="display:inline-block;background:#111;color:#fff;text-decoration:none;padding:11px 18px;border-radius:9px;font-weight:600;margin:0 8px 8px 0">Call ${esc(b.name.split(" ")[0])}</a>
<a href="mailto:${esc(b.email)}" style="display:inline-block;background:#f1f1f3;color:#111;text-decoration:none;padding:11px 18px;border-radius:9px;font-weight:600;margin:0 0 8px">Email back</a>
</p>
<p style="margin:14px 0 0;color:#999;font-size:12px">Hitting Reply also answers ${esc(b.email)}.</p>
</div></body></html>`;
}

async function sendEmail(b: BookingRequest): Promise<{ ok: boolean; reason?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.BOOKING_EMAIL;
  if (!apiKey || !to) return { ok: false, reason: "email-not-configured" };

  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.BOOKING_FROM || DEFAULT_FROM,
        to: to.split(",").map((s) => s.trim()).filter(Boolean),
        reply_to: b.email,
        subject: `New booking: ${b.eventType} on ${prettyDate(b.date)} — ${b.name}`,
        text: bookingText(b),
        html: bookingHtml(b),
      }),
    });
    if (!res.ok) return { ok: false, reason: `resend ${res.status}: ${(await res.text()).slice(0, 300)}` };
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: `resend unreachable: ${String(err)}` };
  }
}

async function sendPush(b: BookingRequest): Promise<boolean> {
  const topic = process.env.NTFY_TOPIC;
  if (!topic) return false;
  const town = b.location.split(",")[0].trim().slice(0, 40);
  try {
    const res = await fetch(process.env.NTFY_SERVER || "https://ntfy.sh", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic,
        title: "New booking request",
        message: `${b.eventType} · ${prettyDate(b.date)} · ${town}\nFull details are in your email.`,
        tags: ["tada"],
        priority: 4,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Email is what counts: a request is only "sent" once the email went out.
 * The push follows only a delivered email, since it points Jimmy there.
 */
export async function notifyBooking(b: BookingRequest): Promise<NotifyResult> {
  const email = await sendEmail(b);
  if (!email.ok) return { emailed: false, pushed: false, reason: email.reason };
  return { emailed: true, pushed: await sendPush(b) };
}
