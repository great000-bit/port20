// Sends an email through Resend when someone opens the portfolio.
// Env vars (set in Vercel): RESEND_API_KEY, NOTIFY_TO_EMAIL, NOTIFY_FROM (optional)

const BOT_PATTERN =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|headless|lighthouse|pingdom|uptime|curl|wget|python-requests|vercel/i;

const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const decode = (value) => {
  try {
    return decodeURIComponent(value || "");
  } catch {
    return value || "";
  }
};

const readBody = async (req) => {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
};

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_TO_EMAIL;
  if (!apiKey || !to) {
    return res.status(200).json({ ok: false, reason: "not configured" });
  }

  const userAgent = req.headers["user-agent"] || "";
  if (!userAgent || BOT_PATTERN.test(userAgent)) {
    return res.status(200).json({ ok: true, skipped: "bot" });
  }

  const body = await readBody(req);
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : "") ||
    req.headers["x-real-ip"] ||
    "Unknown";

  const city = decode(req.headers["x-vercel-ip-city"]);
  const region = req.headers["x-vercel-ip-country-region"] || "";
  const country = req.headers["x-vercel-ip-country"] || "";
  const location = [city, region, country].filter(Boolean).join(", ") || "Unknown";

  const page = String(body.page || "/").slice(0, 200);
  const referrer = String(body.referrer || "").slice(0, 300) || "Direct";
  const screen = String(body.screen || "").slice(0, 30);
  const language = String(body.language || "").slice(0, 30);
  const time = new Date().toLocaleString("en-GB", {
    timeZone: "Africa/Lagos",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const rows = [
    ["Page", page],
    ["From", referrer],
    ["Location", location],
    ["IP", ip],
    ["Device", userAgent],
    ["Screen", screen],
    ["Language", language],
    ["Time (WAT)", time],
  ];

  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111">
<p style="font-size:16px;margin:0 0 12px"><strong>Someone just opened your portfolio</strong></p>
<table cellpadding="6" style="border-collapse:collapse">
${rows
  .map(
    ([k, v]) =>
      `<tr><td style="color:#666;vertical-align:top">${k}</td><td>${escapeHtml(v)}</td></tr>`
  )
  .join("\n")}
</table></div>`;

  const text = ["Someone just opened your portfolio", "", ...rows.map(([k, v]) => `${k}: ${v}`)].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.NOTIFY_FROM || "Portfolio Alerts <onboarding@resend.dev>",
        to: [to],
        subject: `Portfolio visit: ${location} (${page})`,
        html,
        text,
      }),
    });
    return res.status(200).json({ ok: response.ok });
  } catch {
    return res.status(200).json({ ok: false });
  }
}
