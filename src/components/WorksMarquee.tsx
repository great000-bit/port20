import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import projects from "../data/projects.json";
import uiux from "../data/uiux.json";

type Item = { to: string; src: string; title: string; tag: string };

const web: Item[] = [
  ...projects.map((p) => ({ to: `/work/${p.slug}`, src: p.img, title: p.name, tag: "Web project" })),
  ...uiux.projects.map((p) => ({ to: `/uiux/${p.slug}`, src: p.cover, title: p.title, tag: "UI/UX design" })),
];

const design: Item[] = [
  ...[6, 7, 5, 3, 1, 2, 4, 8, 9].map((n) => ({ to: "/graphics", src: `/graphics/flyers/flyer-0${n}.jpg`, title: "Flyer and brand design", tag: "Graphics" })),
  { to: "/graphics", src: "/graphics/ads/zenlyfe-01.jpg", title: "Zenlyfe ad campaign", tag: "Ads design" },
  { to: "/graphics", src: "/graphics/ads/celloux-02.jpg", title: "Celloux ad campaign", tag: "Ads design" },
];

function Row({ items, reverse, seconds, portrait }: { items: Item[]; reverse?: boolean; seconds: number; portrait?: boolean }) {
  const loop = [...items, ...items];
  return (
    <div className="wm-row">
      <div className={`wm-track${reverse ? " rev" : ""}`} style={{ animationDuration: `${seconds}s` }}>
        {loop.map((it, i) => (
          <Link
            key={`${it.src}-${i}`}
            to={it.to}
            className={`wm-card${portrait ? " port" : ""}`}
            aria-hidden={i >= items.length}
            tabIndex={i >= items.length ? -1 : 0}
          >
            <span className="wm-img">
              <img src={it.src} alt={i >= items.length ? "" : it.title} loading="lazy" decoding="async" draggable={false} />
            </span>
            <span className="wm-meta">
              <b>{it.title}</b>
              <em>{it.tag}</em>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function WorksMarquee() {
  return (
    <section id="works" className="wm" aria-label="Selected work">
      <style>{`
        .wm{padding:clamp(56px,9vh,110px) 0 clamp(64px,10vh,120px);background:var(--bg);overflow:hidden}
        .wm-head{max-width:1280px;margin:0 auto 38px;padding:0 clamp(24px,5vw,64px);display:flex;align-items:flex-end;justify-content:space-between;gap:20px;flex-wrap:wrap}
        .wm-head h2{margin:0;font:700 clamp(30px,4.4vw,52px)/1.05 Geist,Arial,sans-serif;letter-spacing:-.045em;color:var(--fg)}
        .wm-head p{margin:10px 0 0;max-width:460px;font:15px/1.6 Arial,sans-serif;color:var(--fg-muted)}
        .wm-all{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:999px;border:1px solid var(--border);color:var(--fg);font:600 13px Arial,sans-serif;text-decoration:none;transition:border-color .2s,transform .2s}
        .wm-all:hover{border-color:var(--accent-text);transform:translateY(-2px)}
        .wm-row{position:relative;overflow:hidden;padding:10px 0;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
        .wm-row+.wm-row{margin-top:14px}
        .wm-track{display:flex;gap:20px;width:max-content;animation:wm-slide linear infinite;will-change:transform}
        .wm-track.rev{animation-direction:reverse}
        .wm-row:hover .wm-track,.wm-row:focus-within .wm-track{animation-play-state:paused}
        @keyframes wm-slide{from{transform:translateX(0)}to{transform:translateX(calc(-50% - 10px))}}
        .wm-card{display:block;flex:none;width:clamp(250px,26vw,380px);text-decoration:none;color:var(--fg)}
        .wm-card.port{width:clamp(170px,17vw,240px)}
        .wm-img{display:block;aspect-ratio:16/10;overflow:hidden;border-radius:20px;border:1px solid var(--border);background:var(--bg-3);box-shadow:0 18px 40px rgba(0,0,0,.28);transition:transform .35s ease,border-color .35s}
        .wm-card.port .wm-img{aspect-ratio:4/5}
        .wm-img img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .6s ease}
        .wm-card:hover .wm-img{transform:translateY(-6px);border-color:var(--accent-text)}
        .wm-card:hover .wm-img img{transform:scale(1.05)}
        .wm-meta{display:flex;flex-direction:column;gap:3px;padding:12px 4px 0}
        .wm-meta b{font:600 14px/1.35 Geist,Arial,sans-serif;color:var(--fg);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .wm-meta em{font:normal 11px Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:var(--accent-text)}
        @media (prefers-reduced-motion:reduce){.wm-track{animation:none}.wm-row{overflow-x:auto;-webkit-mask-image:none;mask-image:none}}
      `}</style>
      <div className="wm-head" data-aos="fade-up">
        <div>
          <h2>Here's what I've been up to.</h2>
          <p>Websites, products, interfaces and brand designs. Hover to pause, tap any piece to open it.</p>
        </div>
        <a href="#portfolio" className="wm-all">
          All projects <ArrowRight size={14} />
        </a>
      </div>
      <Row items={web} seconds={Math.max(40, web.length * 5)} />
      <Row items={design} seconds={Math.max(38, design.length * 4)} reverse portrait />
    </section>
  );
}
