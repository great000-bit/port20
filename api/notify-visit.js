// Emails you when someone opens the portfolio.
import {
  BOT_PATTERN, block, clean, detailRows, getLocationDetails, getVisitor,
  languageName, visitorLocalTime, pageName, readBody, sendEmail, shell,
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
  const localTime = visitorLocalTime(body, visitor);
  const location = getLocationDetails(body, visitor);

  const rows = [
    ["Page", pageName(page)],
    ["Came from", referrer],
    ["Location source", location.source],
    ["GPS accuracy", location.accuracy],
    ["Latitude", location.latitude],
    ["Longitude", location.longitude],
    ["Open map", location.mapsUrl],
    ["City", visitor.city],
    ["State / Region", visitor.region],
    ["Country", visitor.country],
    ["Continent", visitor.continent],
    ["Postal code (approx.)", visitor.postalCode],
    ["Visitor time zone", localTime.timezone],
    ["Device", visitor.device],
    ["IP address", visitor.ip],
    ["Screen", clean(body.screen, 30)],
    ["Language", languageName(clean(body.language, 30))],
  ];

  const html = shell({
    badge: "New visit",
    title: "Someone just opened your portfolio",
    subtitle: `Visitor local time: ${localTime.value}`,
    location: visitor.location,
    blocksHtml: block(detailRows(rows), 8),
  });

  const text = [
    "Hey Great, someone just opened your portfolio", "",
    `Location: ${visitor.location}`,
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    `Visitor local time: ${localTime.value}`,
    `Visitor time zone: ${localTime.timezone}`,
  ].join("\n");

  const ok = await sendEmail({ subject: "Hey Great, someone just opened your portfolio", html, text });
  return res.status(200).json({ ok });
}
