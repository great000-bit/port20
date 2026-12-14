import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Maximize2, X } from "lucide-react";

export type Shot = { key: string; label: string; src: string; alt: string; tall?: boolean };

function Lightbox({ shot, onClose }: { shot: Shot; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <div className="sv-lightbox" role="dialog" aria-modal="true" aria-label={shot.alt} onClick={onClose}>
      <button ref={closeRef} className="sv-lightbox-close" onClick={onClose} aria-label="Close screenshot">
        <X size={20} />
      </button>
      <div className="sv-lightbox-scroll" onClick={(e) => e.stopPropagation()}>
        <img src={shot.src} alt={shot.alt} />
      </div>
      <p className="sv-lightbox-cap">{shot.label} · tap anywhere outside to close</p>
    </div>,
    document.body,
  );
}

/** Glass window that shows the real account screenshots at full resolution, with tabs, a scan reveal and a full-size view. */
export default function ScreenshotViewer({ label, shots }: { label: string; shots: Shot[] }) {
  const [active, setActive] = useState(0);
  const [zoom, setZoom] = useState<Shot | null>(null);
  const shot = shots[active];

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <figure className="sv" onMouseMove={onMove}>
      <div className="sv-top">
        <span className="sv-dot" />
        <span>{label}</span>
        <span className="sv-note">Original screenshots</span>
      </div>
      <div className="sv-tabs" role="tablist" aria-label={`${label} screenshots`}>
        {shots.map((s, i) => (
          <button key={s.key} role="tab" aria-selected={i === active} className={i === active ? "on" : ""} onClick={() => setActive(i)}>
            {i === active && <motion.span layoutId={`sv-pill-${label}`} className="sv-pill" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
            <span>{s.label}</span>
          </button>
        ))}
      </div>
      <div className="sv-stage">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={shot.key}
            className={`sv-scroll${shot.tall ? " tall" : ""}`}
            initial={{ opacity: 0, y: 18, filter: "blur(7px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src={shot.src} alt={shot.alt} loading="lazy" decoding="async" onClick={() => setZoom(shot)} />
            <motion.span className="sv-scan" aria-hidden="true" initial={{ top: "-35%" }} animate={{ top: "135%" }} transition={{ duration: 1.2, ease: "easeInOut", delay: 0.15 }} />
          </motion.div>
        </AnimatePresence>
        <button className="sv-zoom" onClick={() => setZoom(shot)} aria-label="Open screenshot full size">
          <Maximize2 size={14} /> Full size
        </button>
        {shot.tall && <span className="sv-hint">Scroll to see more</span>}
      </div>
      <figcaption>Captured straight from the account and shown at full resolution.</figcaption>
      {zoom && <Lightbox shot={zoom} onClose={() => setZoom(null)} />}
    </figure>
  );
}
