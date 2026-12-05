import { useEffect } from "react";

const SESSION_KEY = "visit-notified";
const OWNER_KEY = "portfolio-owner";

// Sends one visit alert per browser session. Visit the site once with
// ?owner=1 on your own devices to stop getting alerts for yourself.
const VisitNotifier = () => {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("owner") === "1") localStorage.setItem(OWNER_KEY, "1");
      if (localStorage.getItem(OWNER_KEY) === "1") return;
      if (sessionStorage.getItem(SESSION_KEY)) return;
      if (["localhost", "127.0.0.1"].includes(window.location.hostname)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      return;
    }

    fetch("/api/notify-visit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      keepalive: true,
      body: JSON.stringify({
        page: window.location.pathname,
        referrer: document.referrer,
        screen: `${window.screen.width}x${window.screen.height}`,
        language: navigator.language,
      }),
    }).catch(() => undefined);
  }, []);

  return null;
};

export default VisitNotifier;
