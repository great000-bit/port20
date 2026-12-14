// Emails you what a visitor did on the portfolio (pages, sections, clicks, time spent).
import {
  BOT_PATTERN, block, chips, clean, detailRows, escapeHtml, formatDuration,
  getLocationDetails, getVisitor, visitorLocalTime, pageName, readBody,
  sectionLabel, sendEmail, shell, statTiles,
} from "./_shared.js";

const asArray = (value, max) => (Array.isArray(value) ? value.slice(0, max) : []);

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
  const pages = asArray(body.pages, 20).map((p) => ({
    path: clean(p?.path, 120) || "/",
    seconds: Math.min(Number(p?.seconds) || 0, 6 * 60 * 60),
  }));
  const sections = asArray(body.sections, 60).map((s) => ({
    path: clean(s?.path, 120) || "/",
    label: clean(s?.label, 60),
  }));
  const actions = asArray(body.actions, 20).map((a) => clean(a, 120)).filter(Boolean);
  if (!pages.length) return res.status(200).json({ ok: true, skipped: "empty" });

  const totalSeconds = pages.reduce((sum, p) => sum + p.seconds, 0);
  const localTime = visitorLocalTime(body, visitor);
  const location = getLocationDetails(body, visitor);

  const pageList = pages.map((p) => `<tr>
<td style="padding:9px 0;border-bottom:1px solid #26262b;color:#f2f2f2;font-size:14px;font-weight:600">${escapeHtml(pageName(p.path))}</td>
<td style="padding:9px 0;border-bottom:1px solid #26262b;color:#8a8a93;font-size:13px;text-align:right;white-space:nowrap">${formatDuration(p.seconds)}</td>
</tr>`).join("");

  const sectionGroups = pages.map((p) => p.path)
    .filter((path, i, all) => all.indexOf(path) === i)
    .map((path) => ({ path, labels: sections.filter((s) => s.path === path).map((s) => s.label) }))
    .filter((g) => g.labels.length);

  const sectionHtml = sectionGroups.map((g) =>
    `<div style="color:#8a8a93;font-size:12px;margin:0 0 8px">${escapeHtml(pageName(g.path))}</div>${chips(g.labels)}`
  ).join('<div style="height:10px"></div>');

  const actionHtml = actions.map((a) =>
    `<div style="color:#f2f2f2;font-size:14px;padding:9px 0;border-bottom:1px solid #26262b">${escapeHtml(a)}</div>`
  ).join("");

  const blocks = [
    block(statTiles([
      ["Time on site", formatDuration(totalSeconds)],
      ["Pages", String(new Set(pages.map((p) => p.path)).size)],
      ["Sections", String(sections.length)],
    ]), 8),
    block(`${sectionLabel("Pages visited")}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${pageList}</table>`),
    sectionHtml ? block(`${sectionLabel("Sections they looked at")}${sectionHtml}`) : "",
    actionHtml ? block(`${sectionLabel("What they did")}${actionHtml}`) : "",
    block(detailRows([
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
    ]), 12),
  ].join("");

  const html = shell({
    badge: "Visit summary",
    title: "Here's what your visitor did",
    subtitle: `Visitor local time: ${localTime.value}`,
    location: visitor.location,
    blocksHtml: blocks,
  });

  const text = [
    "Hey Great, here's what your visitor did on your portfolio", "",
    `Location: ${visitor.location}`,
    `Time on site: ${formatDuration(totalSeconds)}`, "",
    "Pages:", ...pages.map((p) => `- ${pageName(p.path)} (${formatDuration(p.seconds)})`),
    ...(sectionGroups.length ? ["", "Sections:", ...sectionGroups.map((g) => `- ${pageName(g.path)}: ${g.labels.join(", ")}`)] : []),
    ...(actions.length ? ["", "Actions:", ...actions.map((a) => `- ${a}`)] : []),
    "", `Location source: ${location.source}`,
    `GPS accuracy: ${location.accuracy || "Not available"}`,
    `Coordinates: ${location.latitude && location.longitude ? `${location.latitude}, ${location.longitude}` : "Not available"}`,
    `Map: ${location.mapsUrl || "Not available"}`,
    `Device: ${visitor.device}`,
    `IP address: ${visitor.ip}`,
    `Visitor local time: ${localTime.value}`,
    `Visitor time zone: ${localTime.timezone}`,
  ].join("\n");

  const ok = await sendEmail({
    subject: "Hey Great, here's what your visitor did on your portfolio",
    html, text,
  });
  return res.status(200).json({ ok });
}
