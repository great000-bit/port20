import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const FIGURES = [
  { src: "/great-emman-wori-smile.webp", alt: "Great Emman-Wori smiling in an olive native shirt", handle: "@creative_emman" },
  { src: "/great-emman-wori-2026.webp", alt: "Great Emman-Wori portrait", handle: "@great_emman_wori" },
];

export default function AboutImages() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const yB = useTransform(scrollYProgress, [0, 1], [-20, 70]);
  const rA = useTransform(scrollYProgress, [0, 1], [-5, 1]);
  const rB = useTransform(scrollYProgress, [0, 1], [4, -2]);
  const ys = [yA, yB];
  const rs = [rA, rB];

  return (
    <section ref={ref} className="ai" aria-label="Photos of Great Emman-Wori">
      <style>{`
        .ai{background:var(--bg);padding:clamp(24px,5vh,60px) clamp(20px,5vw,64px) clamp(80px,12vh,140px);overflow:hidden}
        .ai-grid{max-width:1040px;margin:0 auto;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(16px,3.4vw,44px);align-items:start}
        .ai-fig{margin:0}
        .ai-fig:nth-child(2){margin-top:clamp(36px,8vw,110px)}
        .ai-frame{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:clamp(18px,2.4vw,30px);border:1px solid var(--border);background:var(--bg-3);box-shadow:0 30px 70px rgba(0,0,0,.4)}
        .ai-frame img{width:100%;height:100%;object-fit:cover;object-position:top;display:block;transition:transform .8s cubic-bezier(.22,1,.36,1)}
        .ai-frame:hover img{transform:scale(1.045)}
        .ai-cap{display:block;margin-top:14px;font:600 14px Arial,sans-serif;letter-spacing:.02em;color:var(--fg-muted)}
        @media (max-width:520px){.ai-grid{gap:12px}.ai-cap{font-size:12px}}
      `}</style>
      <div className="ai-grid">
        {FIGURES.map((f, i) => (
          <motion.figure
            key={f.src}
            className="ai-fig"
            style={{ y: ys[i], rotate: rs[i] }}
            initial={{ opacity: 0, clipPath: "inset(14% 0 0 0 round 28px)" }}
            whileInView={{ opacity: 1, clipPath: "inset(0% 0 0 0 round 0px)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: i * 0.12 }}
          >
            <div className="ai-frame">
              <img src={f.src} alt={f.alt} loading="lazy" decoding="async" />
            </div>
            <figcaption className="ai-cap">{f.handle}</figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
