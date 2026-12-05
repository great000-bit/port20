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

const describeDevice = (ua) => {
  const device = /iPhone/i.test(ua)
    ? "iPhone"
    : /iPad/i.test(ua)
    ? "iPad"
    : /Android/i.test(ua)
    ? "Android"
    : /Windows/i.test(ua)
    ? "Windows"
    : /Macintosh|Mac OS X/i.test(ua)
    ? "Mac"
    : /Linux/i.test(ua)
    ? "Linux"
    : "Unknown device";
  const browser = /CriOS|Chrome/i.test(ua) && !/Edg/i.test(ua)
    ? "Chrome"
    : /Edg/i.test(ua)
    ? "Edge"
    : /FxiOS|Firefox/i.test(ua)
    ? "Firefox"
    : /Safari/i.test(ua)
    ? "Safari"
    : "Browser";
  return `${device} · ${browser}`;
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

  const device = describeDevice(userAgent);
  const rows = [
    ["Page", page],
    ["Came from", referrer],
    ["Device", device],
    ["IP address", ip],
    ["Screen", screen],
    ["Language", language],
  ].filter(([, v]) => v);

  const rowHtml = rows
    .map(
      ([k, v]) => `<tr>
<td style="padding:14px 0;border-bottom:1px solid #26262b;color:#8a8a93;font-size:13px;width:110px;vertical-align:top">${k}</td>
<td style="padding:14px 0;border-bottom:1px solid #26262b;color:#f2f2f2;font-size:14px;font-weight:600;vertical-align:top;word-break:break-all">${escapeHtml(v)}</td>
</tr>`
    )
    .join("");

  const html = `<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:#0b0b0d">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#0b0b0d;padding:32px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#141418;border:1px solid #26262b;border-radius:20px;overflow:hidden;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif">
<tr><td style="height:5px;background:#b6f23a;font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:32px 28px 8px">
<span style="display:inline-block;background:#1f2410;color:#b6f23a;font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;padding:6px 12px;border-radius:999px">New visit</span>
<h1 style="margin:18px 0 6px;color:#ffffff;font-size:26px;line-height:1.25;font-weight:700">Someone just opened your portfolio</h1>
<p style="margin:0;color:#8a8a93;font-size:14px">${escapeHtml(time)} (WAT)</p>
</td></tr>
<tr><td style="padding:20px 28px 4px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#1b1b21;border-radius:14px">
<tr><td style="padding:18px 20px">
<div style="color:#8a8a93;font-size:11px;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:6px">Location</div>
<div style="color:#ffffff;font-size:20px;font-weight:700">${escapeHtml(location)}</div>
</td></tr></table>
</td></tr>
<tr><td style="padding:8px 28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rowHtml}</table>
</td></tr>
<tr><td style="padding:4px 28px 28px">
<a href="https://www.greatemmanwori.cv" style="display:inline-block;background:#b6f23a;color:#0b0b0d;font-size:14px;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:999px">Open portfolio</a>
</td></tr>
<tr><td style="padding:16px 28px;background:#101014;color:#5d5d66;font-size:12px">Portfolio alerts &middot; greatemmanwori.cv</td></tr>
</table>
</td></tr></table>
</body></html>`;

  const text = [
    "Someone just opened your portfolio",
    "",
    `Location: ${location}`,
    ...rows.map(([k, v]) => `${k}: ${v}`),
    `Time (WAT): ${time}`,
  ].join("\n");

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
