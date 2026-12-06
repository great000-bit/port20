// Emails you when someone opens the portfolio.
// Env vars (set in Vercel): RESEND_API_KEY, NOTIFY_TO_EMAIL, NOTIFY_FROM (optional)
import {
  BOT_PATTERN,
  block,
  clean,
  detailRows,
  getVisitor,
  languageName,
  nowInLagos,
  pageName,
  readBody,
  sendEmail,
  shell,
  TIME_ZONE_NAME,
} from "./_shared.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }

  const visitor = getVisitor(req);
  if (!visitor.userAgent || BOT_PATTERN.test(visitor.userAgent)) {
    return res.status(200).json({ ok: true, skipped: "bot" });
  }

  const body = readBody(req);
  const page = clean(body.page || "/");
  const referrer = clean(body.referrer, 300) || "Direct";
  const time = nowInLagos();

  const rows = [
    ["Page", pageName(page)],
    ["Came from", referrer],
    ["Device", visitor.device],
    ["IP address", visitor.ip],
    ["Screen", clean(body.screen, 30)],
    ["Language", languageName(clean(body.language, 30))],
  ];

  const html = shell({
    badge: "New visit",
    title: "Someone just opened your portfolio",
    subtitle: `${time} (${TIME_ZONE_NAME})`,
    location: visitor.location,
    blocksHtml: block(detailRows(rows), 8),
  });

  const text = [
    "Hey Great, someone just opened your portfolio",
    "",
    `Location: ${visitor.location}`,
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    `Time (${TIME_ZONE_NAME}): ${time}`,
  ].join("\n");

  const ok = await sendEmail({
    subject: "Hey Great, someone just opened your portfolio",
    html,
    text,
  });
  return res.status(200).json({ ok });
}
