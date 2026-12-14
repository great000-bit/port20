// Shared helpers for the portfolio alert functions (not a route, underscore files are ignored by Vercel).

export const BOT_PATTERN =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|headless|lighthouse|pingdom|uptime|curl|wget|python-requests|vercel/i;

export const escapeHtml = (value = "") =>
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

export const readBody = (req) => {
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

export const clean = (value, max = 200) => String(value ?? "").slice(0, max);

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
  const browser =
    /CriOS|Chrome/i.test(ua) && !/Edg/i.test(ua)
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

const NG_STATES = {
  AB: "Abia", AD: "Adamawa", AK: "Akwa Ibom", AN: "Anambra", BA: "Bauchi", BY: "Bayelsa",
  BE: "Benue", BO: "Borno", CR: "Cross River", DE: "Delta", EB: "Ebonyi", ED: "Edo",
  EK: "Ekiti", EN: "Enugu", GO: "Gombe", IM: "Imo", JI: "Jigawa", KD: "Kaduna",
  KN: "Kano", KT: "Katsina", KE: "Kebbi", KO: "Kogi", KW: "Kwara", LA: "Lagos",
  NA: "Nasarawa", NI: "Niger", OG: "Ogun", ON: "Ondo", OS: "Osun", OY: "Oyo",
  PL: "Plateau", RI: "Rivers", SO: "Sokoto", TA: "Taraba", YO: "Yobe", ZA: "Zamfara",
};

const US_STATES = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado",
  CT: "Connecticut", DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas",
  KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts",
  MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana",
  NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico",
  NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma",
  OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota",
  TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington",
  WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};

const CONTINENTS = { AF: "Africa", AN: "Antarctica", AS: "Asia", EU: "Europe", NA: "North America", OC: "Oceania", SA: "South America" };\n\nconst regionName = (country, code) => {
  if (!code) return "";
  if (country === "NG") {
    if (code === "FC") return "Federal Capital Territory";
    return NG_STATES[code] ? `${NG_STATES[code]} State` : code;
  }
  if (country === "US") return US_STATES[code] || "";
  return /^[A-Za-z]{2,3}$/.test(code) ? "" : code;
};

const countryName = (code) => {
  if (!/^[A-Z]{2}$/.test(code)) return "";
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) || code;
  } catch {
    return code;
  }
};

const flagEmoji = (code) =>
  /^[A-Z]{2}$/.test(code)
    ? String.fromCodePoint(...[...code].map((c) => 127397 + c.charCodeAt(0)))
    : "";

export const getVisitor = (req) => {
  const userAgent = req.headers["user-agent"] || "";
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : "") ||
    req.headers["x-real-ip"] ||
    "Unknown";
  const city = decode(req.headers["x-vercel-ip-city"]);
  const regionCode = String(req.headers["x-vercel-ip-country-region"] || "").toUpperCase();
  const countryCode = String(req.headers["x-vercel-ip-country"] || "").toUpperCase();
  const continentCode = String(req.headers["x-vercel-ip-continent"] || "").toUpperCase();
  const region = regionName(countryCode, regionCode);
  const country = countryName(countryCode);
  const continent = CONTINENTS[continentCode] || "";
  const flag = flagEmoji(countryCode);
  const location = [city, region, country, continent].filter(Boolean).join(", ");
  return {
    userAgent, ip,
    location: location ? `${location}${flag ? ` ${flag}` : ""}` : "Unavailable",
    city, region, country, continent,
    postalCode: clean(req.headers["x-vercel-ip-postal-code"], 20),
    latitude: clean(req.headers["x-vercel-ip-latitude"], 30),
    longitude: clean(req.headers["x-vercel-ip-longitude"], 30),
    timezone: clean(req.headers["x-vercel-ip-timezone"], 80),
    device: describeDevice(userAgent),
  };
}; Shared helpers for the portfolio alert functions (not a route, underscore files are ignored by Vercel).

export const BOT_PATTERN =
  /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|headless|lighthouse|pingdom|uptime|curl|wget|python-requests|vercel/i;

export const escapeHtml = (value = "") =>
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

export const readBody = (req) => {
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

export const clean = (value, max = 200) => String(value ?? "").slice(0, max);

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
  const browser =
    /CriOS|Chrome/i.test(ua) && !/Edg/i.test(ua)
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

const NG_STATES = {
  AB: "Abia", AD: "Adamawa", AK: "Akwa Ibom", AN: "Anambra", BA: "Bauchi", BY: "Bayelsa",
  BE: "Benue", BO: "Borno", CR: "Cross River", DE: "Delta", EB: "Ebonyi", ED: "Edo",
  EK: "Ekiti", EN: "Enugu", GO: "Gombe", IM: "Imo", JI: "Jigawa", KD: "Kaduna",
  KN: "Kano", KT: "Katsina", KE: "Kebbi", KO: "Kogi", KW: "Kwara", LA: "Lagos",
  NA: "Nasarawa", NI: "Niger", OG: "Ogun", ON: "Ondo", OS: "Osun", OY: "Oyo",
  PL: "Plateau", RI: "Rivers", SO: "Sokoto", TA: "Taraba", YO: "Yobe", ZA: "Zamfara",
};

const US_STATES = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California", CO: "Colorado",
  CT: "Connecticut", DE: "Delaware", DC: "District of Columbia", FL: "Florida", GA: "Georgia",
  HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana", IA: "Iowa", KS: "Kansas",
  KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland", MA: "Massachusetts",
  MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri", MT: "Montana",
  NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey", NM: "New Mexico",
  NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio", OK: "Oklahoma",
  OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina", SD: "South Dakota",
  TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia", WA: "Washington",
  WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};

const CONTINENTS = { AF: "Africa", AN: "Antarctica", AS: "Asia", EU: "Europe", NA: "North America", OC: "Oceania", SA: "South America" };\n\nconst regionName = (country, code) => {
  if (!code) return "";
  if (country === "NG") {
    if (code === "FC") return "Federal Capital Territory";
    return NG_STATES[code] ? `${NG_STATES[code]} State` : code;
  }
  if (country === "US") return US_STATES[code] || "";
  return /^[A-Za-z]{2,3}$/.test(code) ? "" : code;
};

const countryName = (code) => {
  if (!/^[A-Z]{2}$/.test(code)) return "";
  try {
    return new Intl.DisplayNames(["en"], { type: "region" }).of(code) || code;
  } catch {
    return code;
  }
};

const flagEmoji = (code) =>
  /^[A-Z]{2}$/.test(code)
    ? String.fromCodePoint(...[...code].map((c) => 127397 + c.charCodeAt(0)))
    : "";

export const getVisitor = (req) => {
  const userAgent = req.headers["user-agent"] || "";
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (typeof forwarded === "string" ? forwarded.split(",")[0].trim() : "") ||
    req.headers["x-real-ip"] ||
    "Unknown";
  const city = decode(req.headers["x-vercel-ip-city"]);
  const region = String(req.headers["x-vercel-ip-country-region"] || "").toUpperCase();
  const country = String(req.headers["x-vercel-ip-country"] || "").toUpperCase();
  const place = [city, regionName(country, region), countryName(country)].filter(Boolean).join(", ");
  const flag = flagEmoji(country);
  const location = place ? `${place}${flag ? ` ${flag}` : ""}` : "Unknown";
  return { userAgent, ip, location, device: describeDevice(userAgent) };
};

export const TIME_ZONE_NAME = "West Africa Time";

export const visitorLocalTime = (body = {}, visitor = {}) => {
  const parsed = Date.parse(clean(body.clientTimestamp, 50));
  const date = Number.isFinite(parsed) ? new Date(parsed) : new Date();
  let timeZone = clean(body.clientTimezone, 80) || visitor.timezone || "Africa/Lagos";
  try {
    new Intl.DateTimeFormat("en-GB", { timeZone }).format(date);
  } catch {
    timeZone = visitor.timezone || "Africa/Lagos";
  }
  try {
    return {
      value: new Intl.DateTimeFormat("en-GB", { timeZone, dateStyle: "full", timeStyle: "long" }).format(date),
      timezone: timeZone,
    };
  } catch {
    return { value: date.toISOString(), timezone: "UTC" };
  }
};

export const languageName = (code) => {
  const value = String(code || "").trim();
  if (!value) return "";
  try {
    return new Intl.DisplayNames(["en"], { type: "language" }).of(value) || value;
  } catch {
    return value;
  }
};

export const nowInLagos = () =>
  new Date().toLocaleString("en-GB", {
    timeZone: "Africa/Lagos",
    dateStyle: "medium",
    timeStyle: "short",
  });

export const formatDuration = (totalSeconds) => {
  const s = Math.max(0, Math.round(Number(totalSeconds) || 0));
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  return r ? `${m}m ${r}s` : `${m}m`;
};

export const pageName = (path) => {
  if (path === "/" || path === "") return "Home";
  if (path === "/graphics") return "Graphics";
  if (path === "/uiux") return "User Interface and User Experience Design";
  if (path === "/motion") return "Motion";
  if (path === "/cv") return "Curriculum Vitae";
  const slug = (value) => value.replace(/-/g, " ");
  if (path.startsWith("/uiux/")) return `User Interface and User Experience project: ${slug(path.slice(6))}`;
  if (path.startsWith("/work/")) return `Case study: ${slug(path.slice(6))}`;
  return path;
};

const COLORS = {
  bg: "#0b0b0d",
  card: "#141418",
  panel: "#1b1b21",
  line: "#26262b",
  text: "#f2f2f2",
  muted: "#8a8a93",
  accent: "#b6f23a",
};

export const sectionLabel = (text) =>
  `<div style="color:${COLORS.muted};font-size:11px;letter-spacing:1.2px;text-transform:uppercase;margin:0 0 10px">${escapeHtml(text)}</div>`;

export const detailRows = (rows) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) => `<tr>
<td style="padding:13px 0;border-bottom:1px solid ${COLORS.line};color:${COLORS.muted};font-size:13px;width:110px;vertical-align:top">${escapeHtml(k)}</td>
<td style="padding:13px 0;border-bottom:1px solid ${COLORS.line};color:${COLORS.text};font-size:14px;font-weight:600;vertical-align:top;word-break:break-all">${escapeHtml(v)}</td>
</tr>`
    )
    .join("")}</table>`;

export const statTiles = (tiles) => {
  const width = Math.floor(100 / tiles.length);
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-spacing:8px 0;margin:0 -8px"><tr>${tiles
    .map(
      ([label, value]) => `<td width="${width}%" style="background:${COLORS.panel};border-radius:12px;padding:14px 10px;text-align:center">
<div style="color:#ffffff;font-size:20px;font-weight:700">${escapeHtml(value)}</div>
<div style="color:${COLORS.muted};font-size:11px;margin-top:4px">${escapeHtml(label)}</div>
</td>`
    )
    .join("")}</tr></table>`;
};

export const chips = (items) =>
  items
    .map(
      (item) =>
        `<span style="display:inline-block;background:${COLORS.panel};color:${COLORS.text};font-size:13px;padding:7px 12px;border-radius:999px;margin:0 6px 8px 0">${escapeHtml(item)}</span>`
    )
    .join("");

export const block = (html, top = 20) => `<tr><td style="padding:${top}px 28px 4px">${html}</td></tr>`;

export const shell = ({ badge, title, subtitle, location, blocksHtml }) => `<!DOCTYPE html>
<html><body style="margin:0;padding:0;background:${COLORS.bg}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLORS.bg};padding:32px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:${COLORS.card};border:1px solid ${COLORS.line};border-radius:20px;overflow:hidden;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif">
<tr><td style="height:5px;background:${COLORS.accent};font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:32px 28px 8px">
<span style="display:inline-block;background:#1f2410;color:${COLORS.accent};font-size:11px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;padding:6px 12px;border-radius:999px">${escapeHtml(badge)}</span>
<h1 style="margin:18px 0 6px;color:#ffffff;font-size:26px;line-height:1.25;font-weight:700">${escapeHtml(title)}</h1>
<p style="margin:0;color:${COLORS.muted};font-size:14px">${escapeHtml(subtitle)}</p>
</td></tr>
${block(`<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLORS.panel};border-radius:14px"><tr><td style="padding:18px 20px">
<div style="color:${COLORS.muted};font-size:11px;letter-spacing:1.2px;text-transform:uppercase;margin-bottom:6px">Location</div>
<div style="color:#ffffff;font-size:20px;font-weight:700">${escapeHtml(location)}</div>
</td></tr></table>`)}
${blocksHtml}
<tr><td style="padding:20px 28px 28px">
<a href="https://www.greatemmanwori.cv" style="display:inline-block;background:${COLORS.accent};color:${COLORS.bg};font-size:14px;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:999px">Open portfolio</a>
</td></tr>
<tr><td style="padding:16px 28px;background:#101014;color:#5d5d66;font-size:12px">Portfolio alerts &middot; greatemmanwori.cv</td></tr>
</table>
</td></tr></table>
</body></html>`;

export const sendEmail = async ({ subject, html, text }) => {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.NOTIFY_TO_EMAIL;
  if (!apiKey || !to) return false;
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
        subject,
        html,
        text,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
};
