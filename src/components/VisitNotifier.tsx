import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

const SESSION_KEY = "visit-notified";
const SUMMARY_COUNT_KEY = "visit-summaries";
const OWNER_KEY = "portfolio-owner";
const MAX_SUMMARIES = 3;
const MIN_SECONDS = 3;

const SECTION_LABELS: Record<string, string> = {
  hero: "Hero",
  about: "About",
  services: "Services",
  portfolio: "Portfolio",
  experience: "Experience",
  techstack: "Tech stack",
  testimonials: "Testimonials",
  faq: "FAQ",
  contact: "Contact",
  rates: "Rates",
  "panel-work": "Work tab",
  "panel-about": "About tab",
  "ux-stats": "Stats",
  "ux-web": "On the web",
  "ux-brief": "Project brief",
  "ux-results": "Project results",
  "ux-more": "More projects",
  "cs-delivered": "What was delivered",
  "cs-related": "More projects",
};

const SELECTOR = Object.keys(SECTION_LABELS)
  .map((id) => `#${id}`)
  .join(",");

type PageTime = { path: string; seconds: number };
type SectionSeen = { path: string; label: string };

// Sends one alert when someone opens the portfolio and a summary of what they
// did (pages, sections, clicks, time spent) when they leave. Visit the site once
// with ?owner=1 on your own devices to stop alerts for yourself.
const VisitNotifier = () => {
  const { pathname } = useLocation();
  const enabled = useRef(false);
  const current = useRef({ path: pathname, startedAt: Date.now() });
  const pages = useRef<PageTime[]>([]);
  const sections = useRef<SectionSeen[]>([]);
  const actions = useRef<string[]>([]);
  const pathRef = useRef(pathname);

  // Close the previous page's timer whenever the route changes.
  useEffect(() => {
    if (!enabled.current) {
      current.current = { path: pathname, startedAt: Date.now() };
      pathRef.current = pathname;
      return;
    }
    if (current.current.path !== pathname) {
      pages.current.push({
        path: current.current.path,
        seconds: (Date.now() - current.current.startedAt) / 1000,
      });
      current.current = { path: pathname, startedAt: Date.now() };
      pathRef.current = pathname;
    }
  }, [pathname]);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("owner") === "1") localStorage.setItem(OWNER_KEY, "1");
      if (localStorage.getItem(OWNER_KEY) === "1") return;
      if (["localhost", "127.0.0.1"].includes(window.location.hostname)) return;
    } catch {
      return;
    }

    enabled.current = true;
    current.current = { path: pathRef.current, startedAt: Date.now() };

    try {
      if (!sessionStorage.getItem(SESSION_KEY)) {
        sessionStorage.setItem(SESSION_KEY, "1");
        fetch("/api/notify-visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          keepalive: true,
          body: JSON.stringify({
            page: window.location.pathname,
            referrer: document.referrer,
            screen: `${window.screen.width}x${window.screen.height}`,
            language: navigator.language,
            clientTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            clientTimestamp: new Date().toISOString(),
          }),
        }).catch(() => undefined);
      }
    } catch {
      // storage blocked, skip the open alert
    }

    // Sections: note each one the first time it is mostly on screen.
    const seen = new Set<string>();
    const observed = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const label = SECTION_LABELS[entry.target.id];
          if (!label) return;
          const key = `${pathRef.current}|${label}`;
          if (seen.has(key)) return;
          seen.add(key);
          sections.current.push({ path: pathRef.current, label });
        });
      },
      { threshold: 0.35 }
    );
    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        observer.observe(el);
      });
    };
    scan();
    const scanTimer = window.setInterval(scan, 1500);

    const addAction = (text: string) => {
      const list = actions.current;
      if (list[list.length - 1] === text || list.length >= 20) return;
      list.push(text);
    };

    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const el = target?.closest("a[href], button[role='tab']");
      if (!el) return;
      if (el.tagName === "BUTTON") {
        const label = el.textContent?.trim();
        if (label) addAction(`Opened the ${label} tab`);
        return;
      }
      const href = el.getAttribute("href") || "";
      if (href.startsWith("mailto:")) addAction("Clicked the email link");
      else if (href.startsWith("tel:")) addAction("Clicked the phone number");
      else if (/wa\.me|whatsapp/i.test(href)) addAction("Clicked WhatsApp");
      else if (/\.pdf($|\?)|^\/cv$/i.test(href)) addAction("Opened the CV");
      else if (/^https?:\/\//i.test(href)) {
        try {
          const url = new URL(href);
          if (url.host !== window.location.host) addAction(`Clicked a link to ${url.host.replace(/^www\./, "")}`);
        } catch {
          // ignore malformed links
        }
      }
    };

    const onSubmit = () => addAction("Submitted the contact form");

    const flush = () => {
      pages.current.push({
        path: current.current.path,
        seconds: (Date.now() - current.current.startedAt) / 1000,
      });
      current.current = { path: pathRef.current, startedAt: Date.now() };

      const merged: PageTime[] = [];
      pages.current.forEach((p) => {
        const existing = merged.find((m) => m.path === p.path);
        if (existing) existing.seconds += p.seconds;
        else merged.push({ ...p });
      });
      const total = merged.reduce((sum, p) => sum + p.seconds, 0);
      const payload = {
        clientTimezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        clientTimestamp: new Date().toISOString(),
        pages: merged.map((p) => ({ path: p.path, seconds: Math.round(p.seconds) })),
        sections: sections.current,
        actions: actions.current,
      };
      pages.current = [];
      sections.current = [];
      actions.current = [];
      seen.clear();

      if (total < MIN_SECONDS && !payload.actions.length) return;
      try {
        const count = Number(sessionStorage.getItem(SUMMARY_COUNT_KEY) || "0");
        if (count >= MAX_SUMMARIES) return;
        sessionStorage.setItem(SUMMARY_COUNT_KEY, String(count + 1));
      } catch {
        // storage blocked, send anyway
      }

      const data = JSON.stringify(payload);
      const sent =
        typeof navigator.sendBeacon === "function" &&
        navigator.sendBeacon("/api/notify-activity", new Blob([data], { type: "text/plain" }));
      if (!sent) {
        fetch("/api/notify-activity", {
          method: "POST",
          headers: { "Content-Type": "text/plain" },
          keepalive: true,
          body: data,
        }).catch(() => undefined);
      }
    };

    const onHidden = () => {
      if (document.visibilityState === "hidden") flush();
    };

    document.addEventListener("click", onClick, true);
    document.addEventListener("submit", onSubmit, true);
    document.addEventListener("visibilitychange", onHidden);
    window.addEventListener("pagehide", flush);

    return () => {
      window.clearInterval(scanTimer);
      observer.disconnect();
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("submit", onSubmit, true);
      document.removeEventListener("visibilitychange", onHidden);
      window.removeEventListener("pagehide", flush);
    };
  }, []);

  return null;
};

export default VisitNotifier;
