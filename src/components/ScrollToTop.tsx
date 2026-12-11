import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Every route change starts at the top of the page (or at the #hash target).
 * html has `scroll-behavior: smooth`, which turns a plain scrollTo into an animated
 * scroll that the new page's render interrupts, so it is switched off for the jump.
 */
export default function ScrollToTop() {
  const { pathname, search, hash, key } = useLocation();

  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";

    const jump = () => {
      if (hash) {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        if (target) {
          target.scrollIntoView({ block: "start" });
          return;
        }
      }
      window.scrollTo(0, 0);
      html.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    jump();

    // The next page can mount a moment later (lazy routes), so jump once more
    // unless the visitor has already started scrolling.
    let touched = false;
    const mark = () => {
      touched = true;
    };
    window.addEventListener("wheel", mark, { passive: true, once: true });
    window.addEventListener("touchstart", mark, { passive: true, once: true });
    const raf = window.requestAnimationFrame(() => {
      if (!touched) jump();
    });
    const retry = window.setTimeout(() => {
      if (!touched) jump();
      html.style.scrollBehavior = previous;
    }, 150);

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(retry);
      window.removeEventListener("wheel", mark);
      window.removeEventListener("touchstart", mark);
      html.style.scrollBehavior = previous;
    };
  }, [pathname, search, hash, key]);

  return null;
}
