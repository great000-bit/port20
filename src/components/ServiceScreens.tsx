import { Fragment, useEffect, useRef, useState } from "react";

/* ───────── helpers ───────── */

function useLive<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setLive(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setLive(entry.isIntersecting), {
      rootMargin: "0px 0px -10% 0px",
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, live] as const;
}

const prefersReduced = () =>
  typeof window !== "undefined" &&
  typeof window.matchMedia === "function" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function useTyper(code: string, active: boolean) {
  const reduced = prefersReduced();
  const [n, setN] = useState(reduced ? code.length : 0);
  useEffect(() => {
    if (!active || reduced) return;
    const done = n >= code.length;
    const prev = code[n - 1];
    const delay = done ? 3400 : prev === "\n" ? 170 : 14 + Math.random() * 34;
    const id = window.setTimeout(() => setN(done ? 0 : n + 1), delay);
    return () => window.clearTimeout(id);
  }, [active, n, code, reduced]);
  return n;
}

/* ───────── tiny syntax highlighter ───────── */

const TOKEN =
  /(\/\/.*$)|("(?:[^"\\]|\\.)*"?)|\b(import|from|export|default|const|return|async|await|function|new|if)\b|(<\/?[A-Za-z][\w.]*|\/?>)|(\b\d+\b)|(\b[A-Z][A-Za-z]+\b)/g;

const COLORS = ["", "#7b8272", "#a8bc66", "#d6a2e8", "#7cc4ff", "#f2b36b", "#f2d57a"];

function highlight(line: string) {
  const out: JSX.Element[] = [];
  let last = 0;
  let k = 0;
  for (const m of line.matchAll(TOKEN)) {
    const idx = m.index ?? 0;
    if (idx > last) out.push(<Fragment key={k++}>{line.slice(last, idx)}</Fragment>);
    const group = m.findIndex((g, i) => i > 0 && g !== undefined);
    out.push(
      <span key={k++} style={{ color: COLORS[group] }}>
        {m[0]}
      </span>,
    );
    last = idx + m[0].length;
  }
  if (last < line.length) out.push(<Fragment key={k++}>{line.slice(last)}</Fragment>);
  return out;
}

/* ───────── code editor window ───────── */

const CODE_LINES = 18;

type CodeProps = { file: string; lang: string; code: string };

function CodeScreen({ file, lang, code }: CodeProps) {
  const [ref, live] = useLive<HTMLDivElement>();
  const n = useTyper(code, live);
  const typed = code.slice(0, n).split("\n");

  return (
    <div ref={ref} className="svc-win svc-code" data-live={live}>
      <div className="svc-bar">
        <i />
        <i />
        <i />
        <span>{file}</span>
      </div>
      <div className="svc-code-body" style={{ minHeight: CODE_LINES * 19 + 28 }}>
        <div className="svc-gutter" aria-hidden="true">
          {typed.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre aria-label={`${lang} code sample`}>
          {typed.map((line, i) => (
            <div key={i}>
              {highlight(line)}
              {i === typed.length - 1 && <span className="svc-caret" />}
            </div>
          ))}
        </pre>
      </div>
      <div className="svc-status">
        <span>{lang}</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}

const FRONT_CODE = `// Hero.tsx
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="grid gap-8">
      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Impactful websites
      </motion.h1>
      <Button size="lg">
        Start a project
      </Button>
    </section>
  );
}`;

const BACK_CODE = `// routes/projects.ts
import express from "express";
import { supabase } from "../db";

const router = express.Router();

router.get("/projects", async (req, res) => {
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("created_at");

  if (error) return res.status(500).json({ error });
  res.json(data);
});

export default router;`;

export const FrontEndScreen = () => <CodeScreen file="Hero.tsx" lang="TypeScript React" code={FRONT_CODE} />;
export const BackEndScreen = () => <CodeScreen file="projects.ts" lang="Node.js" code={BACK_CODE} />;

/* ───────── Figma style design screen ───────── */

export function DesignScreen() {
  const [ref, live] = useLive<HTMLDivElement>();
  return (
    <div ref={ref} className="svc-win svc-fig" data-live={live} aria-label="Figma design in progress" role="img">
      <div className="svc-bar">
        <i />
        <i />
        <i />
        <span>Landing page · Figma</span>
        <b>Design</b>
        <em>Prototype</em>
      </div>
      <div className="svc-fig-body">
        <aside className="svc-layers">
          <p>Layers</p>
          <ul>
            <li className="li0">Frame</li>
            <li className="li1">Navbar</li>
            <li className="li2">Headline</li>
            <li className="li3">Button</li>
            <li className="li4">Image</li>
          </ul>
        </aside>
        <div className="svc-canvas">
          <div className="svc-frame">
            <span className="svc-frame-label">Desktop</span>
            <div className="fx fx-nav" />
            <div className="fx fx-h1" />
            <div className="fx fx-h2" />
            <div className="fx fx-btn" />
            <div className="fx fx-img" />
            <div className="fx fx-sel fx-sel1">
              <u /> <u /> <u /> <u />
            </div>
            <div className="fx fx-sel fx-sel2">
              <u /> <u /> <u /> <u />
            </div>
          </div>
          <div className="svc-cursor">
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 1l11 5.2-4.6 1.4L6.8 12.5z" fill="#fff" stroke="#18a0fb" strokeWidth="1.2" strokeLinejoin="round" />
            </svg>
            <span>Emman</span>
          </div>
        </div>
        <aside className="svc-props">
          <p>Design</p>
          <div>
            <small>W</small>
            <span>1440</span>
          </div>
          <div>
            <small>H</small>
            <span>900</span>
          </div>
          <div>
            <small>R</small>
            <span>12</span>
          </div>
          <p className="svc-props-h">Fill</p>
          <div>
            <i className="swatch" />
            <span>5F6B1F</span>
          </div>
          <p className="svc-props-h">Layout</p>
          <div>
            <span>Auto</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

/* ───────── SEO screen ───────── */

const RINGS = [
  { label: "Performance", score: 98 },
  { label: "Accessibility", score: 100 },
  { label: "SEO", score: 100 },
];

const SEO_ROWS = ["Sitemap submitted", "Person and FAQ schema", "llms.txt and robots rules", "Canonical, Open Graph, alt text"];

export function SeoScreen() {
  const [ref, live] = useLive<HTMLDivElement>();
  return (
    <div ref={ref} className="svc-win svc-seo" data-live={live}>
      <div className="svc-bar">
        <i />
        <i />
        <i />
        <span>SEO audit · greatemmanwori.cv</span>
      </div>
      <div className="svc-seo-body">
        <div className="svc-serp">
          <div className="svc-serp-top">
            <span className="svc-fav">G</span>
            <div>
              <strong>Great Emman-Wori</strong>
              <small>https://www.greatemmanwori.cv</small>
            </div>
            <span className="svc-rank">#1</span>
          </div>
          <h4>Great Emman-Wori | Full-Stack Developer and Designer</h4>
          <p>Full-stack developer, UI/UX designer and brand designer building fast websites, apps and brands.</p>
        </div>
        <div className="svc-rings">
          {RINGS.map((r, i) => (
            <div key={r.label} className="svc-ring">
              <svg viewBox="0 0 44 44" aria-hidden="true">
                <circle cx="22" cy="22" r="18" pathLength={100} className="svc-ring-bg" />
                <circle
                  cx="22"
                  cy="22"
                  r="18"
                  pathLength={100}
                  className="svc-ring-fg"
                  style={{ ["--off" as string]: 100 - r.score, animationDelay: `${i * 0.18}s` }}
                />
              </svg>
              <b>{r.score}</b>
              <small>{r.label}</small>
            </div>
          ))}
        </div>
        <ul className="svc-rows">
          {SEO_ROWS.map((row, i) => (
            <li key={row} className={`row${i}`}>
              <i />
              {row}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ───────── styles ───────── */

const appear = (name: string, start: number, end = 93) =>
  `@keyframes ${name}{0%,${start}%{opacity:0}${start + 6}%,${end}%{opacity:1}98%,100%{opacity:0}}`;

export const SCREEN_CSS = `
.svc-stage{display:flex;position:relative;overflow:hidden;border-radius:18px;padding:22px;
  background:radial-gradient(circle at 15% 10%,#a8bc66 0%,rgba(168,188,102,0) 45%),
             radial-gradient(circle at 90% 95%,#7d8c2b 0%,rgba(125,140,43,0) 50%),
             linear-gradient(135deg,#2c3411,#4c5618 60%,#5f6b1f);}
.svc-win{position:relative;display:flex;flex-direction:column;flex:1;min-width:0;border-radius:14px;overflow:hidden;color:#e8ead9;
  background:rgba(14,16,9,.58);backdrop-filter:blur(18px) saturate(140%);-webkit-backdrop-filter:blur(18px) saturate(140%);
  border:1px solid rgba(255,255,255,.16);box-shadow:0 18px 40px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.12);
  font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11.5px;line-height:19px;}
.svc-bar{display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-bottom:1px solid rgba(255,255,255,.1);
  background:rgba(255,255,255,.05);font-family:Arial,sans-serif;font-size:11px;color:rgba(255,255,255,.62)}
.svc-bar i{width:9px;height:9px;border-radius:50%;background:rgba(255,255,255,.28)}
.svc-bar i:nth-child(1){background:#ff5f57}.svc-bar i:nth-child(2){background:#febc2e}.svc-bar i:nth-child(3){background:#28c840}
.svc-bar span{margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.svc-bar b,.svc-bar em{margin-left:auto;font-style:normal;font-weight:500;font-size:10px;padding:2px 8px;border-radius:99px}
.svc-bar b{background:rgba(255,255,255,.14);color:#fff}.svc-bar em{margin-left:0;color:rgba(255,255,255,.5)}
.svc-bar span+b{margin-left:auto}

.svc-code-body{flex:1;display:flex;padding:14px 0 14px 0;overflow:hidden}
.svc-gutter{flex:none;width:34px;text-align:right;padding-right:10px;color:rgba(255,255,255,.28);user-select:none}
.svc-code pre{margin:0;flex:1;min-width:0;white-space:pre;overflow:hidden;font:inherit;color:#e8ead9}
.svc-caret{display:inline-block;width:7px;height:14px;margin-left:1px;vertical-align:-2px;background:#a8bc66;animation:svc-blink 1s steps(1) infinite}
@keyframes svc-blink{50%{opacity:0}}
.svc-status{display:flex;justify-content:space-between;padding:0 12px;height:24px;line-height:24px;font-family:Arial,sans-serif;font-size:10px;
  color:rgba(255,255,255,.5);border-top:1px solid rgba(255,255,255,.1);background:rgba(95,107,31,.35)}

/* figma */
.svc-fig{font-family:Arial,sans-serif;font-size:10px;line-height:1.3}
.svc-fig-body{display:flex;flex:1;min-height:268px}
.svc-layers,.svc-props{flex:none;padding:10px;background:rgba(255,255,255,.04);color:rgba(255,255,255,.7)}
.svc-layers{width:88px;border-right:1px solid rgba(255,255,255,.1)}
.svc-props{width:92px;border-left:1px solid rgba(255,255,255,.1)}
.svc-layers p,.svc-props p{margin:0 0 8px;font-weight:700;color:#fff;font-size:10px}
.svc-layers ul{list-style:none;margin:0;padding:0}
.svc-layers li{padding:4px 6px;border-radius:5px;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.svc-layers li:not(.li0){margin-left:8px}
.svc-props div{display:flex;align-items:center;gap:6px;padding:4px 6px;margin-bottom:4px;border-radius:5px;background:rgba(255,255,255,.07)}
.svc-props small{color:rgba(255,255,255,.45)}
.svc-props-h{margin-top:10px !important}
.swatch{width:10px;height:10px;border-radius:3px;background:#5f6b1f;border:1px solid rgba(255,255,255,.4)}
.svc-canvas{position:relative;flex:1;min-width:0;background:rgba(255,255,255,.04);
  background-image:radial-gradient(rgba(255,255,255,.12) 1px,transparent 1px);background-size:14px 14px}
.svc-frame{position:absolute;left:6%;top:9%;width:88%;height:82%;background:#f4f3ee;border-radius:4px;box-shadow:0 6px 18px rgba(0,0,0,.35)}
.svc-frame-label{position:absolute;left:0;top:-14px;font-size:9px;color:rgba(255,255,255,.55)}
.fx{position:absolute}
.fx-nav{left:0;right:0;top:0;height:11%;background:#fff;border-bottom:1px solid #e3e1d8;border-radius:4px 4px 0 0}
.fx-nav::before{content:"";position:absolute;left:5%;top:36%;width:12%;height:28%;border-radius:3px;background:#5f6b1f}
.fx-nav::after{content:"";position:absolute;right:5%;top:42%;width:30%;height:16%;border-radius:3px;background:#d8d6cc}
.fx-h1{left:8%;top:21%;height:7%;width:58%;background:#1d1d1b;border-radius:3px}
.fx-h2{left:8%;top:32%;height:7%;width:42%;background:#8b8b85;border-radius:3px}
.fx-btn{left:8%;top:48%;width:22%;height:11%;background:#5f6b1f;border-radius:99px}
.fx-img{left:58%;top:21%;width:34%;height:52%;border-radius:8px;background:linear-gradient(145deg,#a8bc66,#5f6b1f)}
.fx-sel{border:1.5px solid #18a0fb;pointer-events:none}
.fx-sel u{position:absolute;width:6px;height:6px;background:#fff;border:1.5px solid #18a0fb}
.fx-sel u:nth-child(1){left:-4px;top:-4px}.fx-sel u:nth-child(2){right:-4px;top:-4px}
.fx-sel u:nth-child(3){left:-4px;bottom:-4px}.fx-sel u:nth-child(4){right:-4px;bottom:-4px}
.fx-sel1{left:58%;top:21%;width:34%;height:52%}
.fx-sel2{left:8%;top:48%;width:22%;height:11%}
.svc-cursor{position:absolute;z-index:3;display:flex;align-items:flex-start;pointer-events:none}
.svc-cursor span{margin:12px 0 0 -2px;padding:1px 6px;border-radius:99px;background:#18a0fb;color:#fff;font-size:9px}

.svc-fig .fx-nav,.svc-fig .fx-h1,.svc-fig .fx-h2,.svc-fig .fx-btn,.svc-fig .fx-img,.svc-fig .fx-sel,.svc-fig .svc-cursor,.svc-fig .svc-layers li{animation-duration:12s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
.fx-nav{animation-name:fx-nav}.fx-h1{animation-name:fx-h1}.fx-h2{animation-name:fx-h2}.fx-btn{animation-name:fx-btn}.fx-img{animation-name:fx-img}
.fx-sel1{animation-name:fx-sel1}.fx-sel2{animation-name:fx-sel2}.svc-cursor{animation-name:fx-cursor}
.svc-layers li.li1{animation-name:li1}.svc-layers li.li2{animation-name:li2}.svc-layers li.li3{animation-name:li3}.svc-layers li.li4{animation-name:li4}
@keyframes fx-nav{0%,5%{opacity:0;transform:translateY(-8px)}10%,93%{opacity:1;transform:none}98%,100%{opacity:0}}
@keyframes fx-h1{0%,12%{opacity:0;width:0}20%,93%{opacity:1;width:58%}98%,100%{opacity:0;width:58%}}
@keyframes fx-h2{0%,18%{opacity:0;width:0}26%,93%{opacity:1;width:42%}98%,100%{opacity:0;width:42%}}
@keyframes fx-btn{0%,28%{opacity:0;transform:scale(.88)}34%,93%{opacity:1;transform:none}98%,100%{opacity:0}}
@keyframes fx-img{0%,38%{opacity:0;transform:scale(.94)}46%,93%{opacity:1;transform:none}98%,100%{opacity:0}}
@keyframes fx-sel1{0%,48%{opacity:0}50%,60%{opacity:1}62%,100%{opacity:0}}
@keyframes fx-sel2{0%,66%{opacity:0}68%,80%{opacity:1}82%,100%{opacity:0}}
@keyframes fx-cursor{
 0%{left:12%;top:92%}8%{left:30%;top:16%}16%{left:30%;top:29%}22%{left:30%;top:37%}30%{left:24%;top:55%}
 42%{left:74%;top:46%}52%{left:74%;top:46%}58%{left:88%;top:68%}70%{left:22%;top:55%}82%{left:22%;top:55%}90%{left:50%;top:95%}100%{left:12%;top:92%}}
${appear("li1", 5)}${appear("li2", 12)}${appear("li3", 28)}${appear("li4", 38)}

/* seo */
.svc-seo{font-family:Arial,sans-serif;font-size:11px}
.svc-seo-body{flex:1;justify-content:center;padding:14px;display:flex;flex-direction:column;gap:14px}
.svc-serp{padding:12px;border-radius:10px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1)}
.svc-serp-top{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.svc-serp-top strong{display:block;color:#fff;font-size:11px}
.svc-serp-top small{display:block;color:rgba(255,255,255,.5);font-size:9.5px}
.svc-fav{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:#5f6b1f;color:#fff;font-weight:700;font-size:11px}
.svc-rank{margin-left:auto;padding:2px 8px;border-radius:99px;background:#a8bc66;color:#1c2208;font-weight:700;font-size:10px}
.svc-serp h4{margin:0 0 3px;font-size:13px;font-weight:500;color:#8ab4f8}
.svc-serp p{margin:0;color:rgba(255,255,255,.62);line-height:1.45;font-size:10.5px}
.svc-rings{display:flex;justify-content:space-around}
.svc-ring{position:relative;width:70px;text-align:center}
.svc-ring svg{width:52px;height:52px;display:block;margin:0 auto;transform:rotate(-90deg)}
.svc-ring circle{fill:none;stroke-width:4;stroke-linecap:round}
.svc-ring-bg{stroke:rgba(255,255,255,.14)}
.svc-ring-fg{stroke:#a8bc66;stroke-dasharray:100;stroke-dashoffset:100}
.svc-ring b{position:absolute;left:0;right:0;top:16px;font-size:13px;color:#fff}
.svc-ring small{display:block;margin-top:4px;color:rgba(255,255,255,.55);font-size:9.5px}
.svc-rows{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.svc-rows li{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;background:rgba(255,255,255,.06);color:rgba(255,255,255,.8)}
.svc-rows i{width:7px;height:7px;border-radius:50%;background:#a8bc66;box-shadow:0 0 8px #a8bc66}
.svc-seo .svc-serp,.svc-seo .svc-rank,.svc-seo .svc-rows li,.svc-seo .svc-ring-fg{animation-duration:11s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
.svc-serp{animation-name:seo-serp}.svc-rank{animation-name:seo-rank}.svc-ring-fg{animation-name:seo-ring}
.svc-rows li.row0{animation-name:row0}.svc-rows li.row1{animation-name:row1}.svc-rows li.row2{animation-name:row2}.svc-rows li.row3{animation-name:row3}
@keyframes seo-serp{0%,2%{opacity:0;transform:translateY(8px)}8%,93%{opacity:1;transform:none}98%,100%{opacity:0}}
@keyframes seo-rank{0%,14%{opacity:0;transform:scale(.6)}20%,93%{opacity:1;transform:none}98%,100%{opacity:0}}
@keyframes seo-ring{0%,16%{stroke-dashoffset:100}38%,93%{stroke-dashoffset:var(--off)}98%,100%{stroke-dashoffset:100}}
${appear("row0", 40)}${appear("row1", 48)}${appear("row2", 56)}${appear("row3", 64)}

.svc-win[data-live="false"] *{animation-play-state:paused !important}

@media (max-width:640px){.svc-props{display:none}.svc-stage{padding:14px}}
@media (max-width:420px){.svc-layers{display:none}.svc-win{font-size:10px}.svc-gutter{width:26px;padding-right:6px}}
@media (prefers-reduced-motion:reduce){.svc-win *{animation:none !important}.svc-ring-fg{stroke-dashoffset:var(--off)}.svc-cursor{display:none}}
`;
