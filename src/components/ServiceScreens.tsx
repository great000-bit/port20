import { Fragment, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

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

function useTyper(code: string, active: boolean, onDone: () => void) {
  const reduced = prefersReduced();
  const [n, setN] = useState(reduced ? code.length : 0);
  useEffect(() => {
    if (!active || reduced) return;
    const done = n >= code.length;
    const prev = code[n - 1];
    const delay = done ? 3000 : prev === "\n" ? 170 : 14 + Math.random() * 34;
    const id = window.setTimeout(() => {
      if (done) {
        setN(0);
        onDone();
      } else setN(n + 1);
    }, delay);
    return () => window.clearTimeout(id);
  }, [active, n, code, reduced, onDone]);
  return n;
}

/* ───────── tiny syntax highlighter ───────── */

const TOKEN =
  /(\/\/.*$|#.*$)|("(?:[^"\\]|\\.)*"?)|\b(import|from|export|default|const|return|async|await|function|new|if|type|def|None|raise|is)\b|(<\/?[A-Za-z][\w.]*|\/?>)|(\b\d+\b)|(\b[A-Z][A-Za-z]+\b)/g;

const COLORS = ["", "#6b7280", "#f0a875", "#c792ea", "#7cc4ff", "#f2d57a", "#82aaff"];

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

type Snippet = { file: string; lang: string; code: string };

function CodeScreen({ snippets }: { snippets: Snippet[] }) {
  const [ref, live] = useLive<HTMLDivElement>();
  const [idx, setIdx] = useState(0);
  const next = useCallback(() => setIdx((i) => (i + 1) % snippets.length), [snippets.length]);
  const snip = snippets[idx];
  const n = useTyper(snip.code, live, next);
  const typed = snip.code.slice(0, n).split("\n");
  const maxLines = Math.max(...snippets.map((x) => x.code.split("\n").length));

  return (
    <div ref={ref} className="svc-win svc-code" data-live={live}>
      <div className="svc-bar">
        <i />
        <i />
        <i />
        <div className="svc-tabs">
          {snippets.map((x, i) => (
            <span key={x.file} className={i === idx ? "on" : ""}>
              {x.file}
            </span>
          ))}
        </div>
      </div>
      <div className="svc-code-body" style={{ minHeight: maxLines * 19 + 28 }}>
        <div className="svc-gutter" aria-hidden="true">
          {typed.map((_, i) => (
            <div key={i}>{i + 1}</div>
          ))}
        </div>
        <pre aria-label={`${snip.lang} code sample`}>
          {typed.map((line, i) => (
            <div key={i}>
              {highlight(line)}
              {i === typed.length - 1 && <span className="svc-caret" />}
            </div>
          ))}
        </pre>
      </div>
      <div className="svc-status">
        <span>{snip.lang}</span>
        <span>UTF-8</span>
      </div>
    </div>
  );
}

const FRONT: Snippet[] = [
  {
    file: "useProjects.ts",
    lang: "TypeScript",
    code: `// useProjects.ts
import {
  keepPreviousData,
  useQuery,
} from "@tanstack/react-query";

export function useProjects(category?: string) {
  return useQuery({
    queryKey: ["projects", category],
    queryFn: ({ signal }) =>
      getProjects({ category, signal }),
    staleTime: 5 * 60_000,
    placeholderData: keepPreviousData,
  });
}`,
  },
  {
    file: "ProjectCard.tsx",
    lang: "TypeScript React",
    code: `// ProjectCard.tsx
type Props = {
  project: Project;
  priority?: boolean;
};

export const ProjectCard = memo(
  ({ project, priority }: Props) => (
    <article className="group rounded-2xl">
      <img
        src={project.cover}
        alt={project.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    </article>
  ),
);`,
  },
];

const BACK: Snippet[] = [
  {
    file: "projects.controller.ts",
    lang: "TypeScript · Node.js",
    code: `// projects.controller.ts
const schema = z.object({
  title: z.string().min(2).max(80),
  category: z.enum(["web", "brand", "ui"]),
});

export const create = asyncHandler(
  async (req, res) => {
    const data = schema.parse(req.body);
    const row = await svc.create(data);
    res.status(201).json(row);
  },
);`,
  },
  {
    file: "projects.py",
    lang: "Python · FastAPI",
    code: `# routers/projects.py
@router.post("/projects", status_code=201)
async def create_project(
    payload: ProjectIn,
    db: AsyncSession = Depends(get_db),
) -> ProjectOut:
    project = await svc.create(db, payload)
    if project is None:
        raise HTTPException(409, "Exists")
    return project`,
  },
];

export const FrontEndScreen = () => <CodeScreen snippets={FRONT} />;
export const BackEndScreen = () => <CodeScreen snippets={BACK} />;

/* ───────── UI/UX: XIV QR project, desktop + tablet + iPhone ───────── */

const Bag = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M6 8h12l-1 12H7L6 8zM9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);
const User = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c1-5 15-5 16 0" />
  </svg>
);
const Heart = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.5-7 10-7 10z" />
  </svg>
);
const Search = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <circle cx="11" cy="11" r="6" />
    <path d="M16 16l5 5" />
  </svg>
);
const Arrow = () => (
  <svg width="46" height="10" viewBox="0 0 46 10" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M0 5h44M39 1l5 4-5 4" />
  </svg>
);

const LOOKS = [
  { src: "/services/xiv-look-1.webp", alt: "Menswear look in cream trousers and tan boots" },
  { src: "/services/xiv-look-2.webp", alt: "Black graphic tee from the summer collection" },
  { src: "/services/xiv-look-3.webp", alt: "Model wearing an abstract print shirt" },
];

function XivPage({ variant }: { variant: "desktop" | "tablet" | "phone" }) {
  return (
    <div className={`xv xv-${variant}`}>
      <header className="xv-nav">
        <div className="xv-l">
          <span className="xv-burger" />
          <nav className="xv-links">
            <b>Home</b>
            <b>Collections</b>
            <b>New</b>
          </nav>
        </div>
        <span className="xv-logo" />
        <div className="xv-r">
          <span className="xv-circle xv-heart">
            <Heart />
          </span>
          <span className="xv-cart">
            <span className="xv-cart-text">Cart</span>
            <span className="xv-circle xv-ring">
              <Bag />
            </span>
          </span>
          <span className="xv-circle">
            <User />
          </span>
        </div>
      </header>
      <div className="xv-cats">
        <span>MEN</span>
        <span>WOMEN</span>
        <span>KIDS</span>
      </div>
      <div className="xv-search">
        <Search />
        <em>Search</em>
      </div>
      <div className="xv-body">
        <div className="xv-copy">
          <h5>
            NEW
            <br />
            COLLECTION
          </h5>
          <p>
            Summer
            <br />
            2024
          </p>
        </div>
        <div className="xv-cards">
          {LOOKS.map((l) => (
            <figure key={l.src} className="xv-card">
              <img src={l.src} alt={l.alt} loading="lazy" decoding="async" />
              <figcaption>
                <small>Cotton T Shirt</small>
                <span>
                  Full Sleeve Zipper <b>$199</b>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="xv-foot">
          <span className="xv-shop">
            Go To Shop <Arrow />
          </span>
        </div>
      </div>
    </div>
  );
}

function useFit(baseW: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => setScale(Math.min(1.25, Math.max(0.3, el.clientWidth / baseW)));
    set();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, [baseW]);
  return [ref, scale] as const;
}

const COMP_W = 900;
const COMP_H = 440;

export function DesignScreen() {
  const [liveRef, live] = useLive<HTMLDivElement>();
  const [fitRef, scale] = useFit(COMP_W);
  return (
    <div ref={liveRef} className="svc-win svc-dev-win" data-live={live}>
      <div className="svc-bar">
        <i />
        <i />
        <i />
        <span>XIV QR · Fashion Store UI · Desktop, Tablet, Mobile</span>
      </div>
      <div ref={fitRef} className="dv-fit" style={{ height: COMP_H * scale + 48 }} role="img" aria-label="XIV QR fashion store UI on desktop, tablet and iPhone">
        <div className="dv-comp" style={{ width: COMP_W, height: COMP_H, transform: `scale(${scale})`, left: `calc(50% - ${(COMP_W / 2) * scale}px)` }}>
          {/* desktop monitor */}
          <div className="dv-mon">
            <div className="dv-mon-bezel">
              <div className="dv-mon-screen">
                <div className="dv-scale" style={{ transform: "scale(.546)" }}>
                  <XivPage variant="desktop" />
                </div>
              </div>
            </div>
            <div className="dv-mon-neck" />
            <div className="dv-mon-base" />
          </div>
          {/* tablet */}
          <div className="dv-pad">
            <i className="dv-cam" />
            <div className="dv-pad-screen">
              <div className="dv-scale" style={{ transform: "scale(.21875)" }}>
                <XivPage variant="tablet" />
              </div>
            </div>
          </div>
          {/* iPhone */}
          <div className="dv-phone">
            <i className="dv-b dv-b1" />
            <i className="dv-b dv-b2" />
            <i className="dv-b dv-b3" />
            <i className="dv-b dv-b4" />
            <div className="dv-phone-bezel">
              <div className="dv-phone-screen">
                <div className="dv-scale" style={{ transform: "scale(.33333)" }}>
                  <XivPage variant="phone" />
                </div>
                <span className="dv-time">9:41</span>
                <span className="dv-batt" />
                <span className="dv-island" />
                <span className="dv-home" />
              </div>
            </div>
          </div>
        </div>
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
        <span>SEO audit · alexmorgan.dev</span>
      </div>
      <div className="svc-seo-body">
        <div className="svc-serp">
          <div className="svc-serp-top">
            <span className="svc-fav">A</span>
            <div>
              <strong>Alex Morgan</strong>
              <small>https://www.alexmorgan.dev</small>
            </div>
            <span className="svc-rank">#1</span>
          </div>
          <h4>Alex Morgan | Full-Stack Developer and Designer</h4>
          <p>Full-stack developer and UI/UX designer building fast, accessible websites, apps and brands.</p>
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
.svc-stage{display:flex;position:relative;overflow:hidden;border-radius:18px;padding:22px;background:#000;border:1px solid rgba(255,255,255,.08);
  background-image:radial-gradient(circle at 12% 0%,rgba(255,255,255,.16) 0%,rgba(255,255,255,0) 42%),
                   radial-gradient(circle at 92% 100%,rgba(130,160,255,.2) 0%,rgba(130,160,255,0) 48%),
                   radial-gradient(circle at 60% 40%,rgba(255,255,255,.05) 0%,rgba(255,255,255,0) 45%);}
.svc-win{position:relative;display:flex;flex-direction:column;flex:1;min-width:0;border-radius:14px;overflow:hidden;color:#ececec;
  background:rgba(255,255,255,.055);backdrop-filter:blur(22px) saturate(150%);-webkit-backdrop-filter:blur(22px) saturate(150%);
  border:1px solid rgba(255,255,255,.17);box-shadow:0 18px 40px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.18);
  font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:11.5px;line-height:19px;}
.svc-bar{display:flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-bottom:1px solid rgba(255,255,255,.1);flex:none;
  background:rgba(255,255,255,.05);font-family:Arial,sans-serif;font-size:11px;color:rgba(255,255,255,.62)}
.svc-bar i{width:9px;height:9px;border-radius:50%;flex:none}
.svc-bar i:nth-child(1){background:#ff5f57}.svc-bar i:nth-child(2){background:#febc2e}.svc-bar i:nth-child(3){background:#28c840}
.svc-bar>span{margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.svc-tabs{display:flex;gap:4px;margin-left:8px;min-width:0;overflow:hidden}
.svc-tabs span{padding:3px 9px;border-radius:6px;white-space:nowrap;color:rgba(255,255,255,.45);transition:background .3s,color .3s}
.svc-tabs span.on{background:rgba(255,255,255,.12);color:#fff}

.svc-code-body{flex:1;display:flex;padding:14px 0;overflow:hidden}
.svc-gutter{flex:none;width:34px;text-align:right;padding-right:10px;color:rgba(255,255,255,.28);user-select:none}
.svc-code pre{margin:0;flex:1;min-width:0;white-space:pre;overflow:hidden;font:inherit;color:#ececec}
.svc-caret{display:inline-block;width:7px;height:14px;margin-left:1px;vertical-align:-2px;background:#fff;animation:svc-blink 1s steps(1) infinite}
@keyframes svc-blink{50%{opacity:0}}
.svc-status{display:flex;justify-content:space-between;padding:0 12px;height:24px;line-height:24px;font-family:Arial,sans-serif;font-size:10px;flex:none;
  color:rgba(255,255,255,.5);border-top:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.05)}

/* devices */
.dv-fit{position:relative;width:100%;padding:24px 0;overflow:hidden}
.dv-comp{position:absolute;top:24px;transform-origin:top left}
.dv-scale{transform-origin:top left}
.dv-comp>div{position:absolute}
.dv-mon{left:200px;top:0;width:570px}
.dv-mon-bezel{position:relative !important;background:#0a0a0a;border-radius:16px;padding:12px 12px 26px;border:1px solid rgba(255,255,255,.2);box-shadow:0 30px 60px rgba(0,0,0,.7)}
.dv-mon-screen{width:546px;height:339px;overflow:hidden;border-radius:4px;background:#f1f1ef}
.dv-mon-neck{position:relative !important;width:84px;height:46px;margin:0 auto;background:linear-gradient(90deg,#76767b,#d6d6db 50%,#76767b)}
.dv-mon-base{position:relative !important;width:210px;height:9px;margin:0 auto;border-radius:0 0 10px 10px;background:linear-gradient(#e4e4e8,#8d8d92)}
.dv-pad{left:0;top:176px;width:184px;height:240px;padding:8px;border-radius:20px;background:#0b0b0b;border:1.5px solid rgba(255,255,255,.3);box-shadow:0 24px 50px rgba(0,0,0,.7);z-index:2}
.dv-pad-screen{width:168px;height:224px;border-radius:12px;overflow:hidden;background:#f1f1ef}
.dv-cam{position:absolute;left:50%;top:3px;width:3px;height:3px;margin-left:-1.5px;border-radius:50%;background:#2c2c2e}
.dv-phone{left:752px;top:118px;width:148px;height:300px;padding:4px;border-radius:30px;z-index:3;
  background:linear-gradient(145deg,#8e8e93,#3a3a3d 45%,#6d6d72);box-shadow:0 26px 50px rgba(0,0,0,.75),inset 0 0 0 1px rgba(255,255,255,.25)}
.dv-phone-bezel{width:100%;height:100%;padding:5px;border-radius:26px;background:#050505}
.dv-phone-screen{position:relative;width:130px;height:281px;border-radius:21px;overflow:hidden;background:#f1f1ef}
.dv-b{position:absolute;width:2px;border-radius:2px;background:#5a5a5f}
.dv-b1{left:-2px;top:46px;height:9px}.dv-b2{left:-2px;top:66px;height:18px}.dv-b3{left:-2px;top:90px;height:18px}.dv-b4{right:-2px;top:80px;height:30px}
.dv-island{position:absolute;left:50%;top:6px;width:40px;height:12px;margin-left:-20px;border-radius:8px;background:#000}
.dv-time{position:absolute;left:14px;top:6px;font:700 6.5px/12px Arial,sans-serif;color:#111}
.dv-batt{position:absolute;right:12px;top:9px;width:10px;height:5px;border-radius:2px;background:#111}
.dv-home{position:absolute;left:50%;bottom:4px;width:42px;height:2px;margin-left:-21px;border-radius:2px;background:#111}
.svc-dev-win .dv-mon,.svc-dev-win .dv-pad,.svc-dev-win .dv-phone{animation:dv-float 7s ease-in-out infinite}
.svc-dev-win .dv-pad{animation-duration:6s;animation-delay:-2s}.svc-dev-win .dv-phone{animation-duration:8s;animation-delay:-4s}
@keyframes dv-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}

/* XIV QR page (from the portfolio project) */
.xv{box-sizing:border-box;position:relative;display:flex;flex-direction:column;background:#f1f1ef;color:#141414;font-family:Geist,Arial,sans-serif;overflow:hidden;text-align:left;line-height:1.25}
.xv *{box-sizing:border-box;margin:0;padding:0}
.xv-nav{display:flex;align-items:center;justify-content:space-between;position:relative;flex:none}
.xv-l,.xv-r{display:flex;align-items:center;gap:var(--g)}
.xv-links{display:flex;gap:22px;font-size:var(--nf)}
.xv-links b{font-weight:600;letter-spacing:.02em}
.xv-burger{width:22px;height:14px;background:linear-gradient(#141414,#141414) 0 0/100% 2px no-repeat,linear-gradient(#141414,#141414) 0 50%/70% 2px no-repeat,linear-gradient(#141414,#141414) 0 100%/100% 2px no-repeat}
.xv-logo{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:0;height:0;border-left:var(--lg) solid #111;border-top:calc(var(--lg)*.8) solid transparent;border-bottom:calc(var(--lg)*.8) solid transparent}
.xv-circle{width:var(--c);height:var(--c);border-radius:50%;background:#141414;color:#fff;display:grid;place-items:center;flex:none}
.xv-circle svg{width:48%;height:48%}
.xv-cart{display:flex;align-items:center;gap:10px;background:#141414;color:#fff;border-radius:99px;padding:0 4px 0 var(--cp);height:var(--c);font-size:var(--nf);font-weight:600}
.xv-cart .xv-ring{background:#f1f1ef;color:#141414;border:3px solid #141414;margin-right:-4px;width:calc(var(--c) + 6px);height:calc(var(--c) + 6px)}
.xv-cats{display:grid;font-size:var(--cf);letter-spacing:.08em;line-height:1.25;font-weight:500;flex:none}
.xv-search{display:flex;align-items:center;justify-content:space-between;background:#dcdcda;height:var(--sh);padding:0 12px;font-size:var(--sf);color:#6b6b6b;border-radius:2px;flex:none}
.xv-search svg{width:15px;height:15px;color:#333}.xv-search em{font-style:normal;letter-spacing:.06em}
.xv-body{flex:1;display:grid;min-height:0}
.xv-copy h5{font:900 var(--hf)/.92 "Arial Black","Helvetica Neue",Arial,sans-serif;letter-spacing:-.01em}
.xv-copy p{font-size:var(--pf);line-height:1.3;margin-top:12px}
.xv-cards{display:grid}
.xv-card{background:#fff;border:1px solid #dadad7;overflow:hidden;display:flex;flex-direction:column;min-height:0}
.xv-card img{width:100%;flex:1;min-height:0;object-fit:cover;object-position:top;display:block}
.xv-card figcaption{display:none;padding:8px 6px;font-size:12px;line-height:1.3;background:#f1f1ef}
.xv-card figcaption small{display:block;color:#777;font-size:.85em}
.xv-card figcaption b{margin-left:6px}
.xv-shop{display:inline-flex;align-items:center;justify-content:space-between;gap:30px;background:#dcdcda;height:var(--bh);padding:0 18px;font-size:var(--bf);font-weight:500;min-width:var(--bw)}

.xv-desktop{width:1000px;height:622px;padding:34px 44px 40px;--g:22px;--nf:14px;--lg:13px;--c:44px;--cp:22px;--cf:14px;--sh:38px;--sf:12px;--hf:56px;--pf:15px;--bh:44px;--bf:14px;--bw:200px}
.xv-desktop .xv-cats{margin-top:20px}.xv-desktop .xv-search{width:320px;margin-top:14px}
.xv-desktop .xv-body{grid-template-columns:340px 1fr;grid-template-areas:"copy cards" "foot cards";grid-template-rows:1fr auto;column-gap:30px;margin-top:22px}
.xv-desktop .xv-copy{grid-area:copy;align-self:end;padding-bottom:34px}.xv-desktop .xv-foot{grid-area:foot}
.xv-desktop .xv-cards{grid-area:cards;grid-template-columns:1fr 1fr;gap:22px;height:300px;align-self:end}
.xv-desktop .xv-card:nth-child(3),.xv-tablet .xv-card:nth-child(3){display:none}
.xv-tablet{width:768px;height:1024px;padding:44px 48px 54px;--g:18px;--nf:15px;--lg:15px;--c:48px;--cp:24px;--cf:16px;--sh:46px;--sf:14px;--hf:72px;--pf:19px;--bh:54px;--bf:16px;--bw:240px}
.xv-tablet .xv-links{display:none}
.xv-tablet .xv-cats{margin-top:28px}.xv-tablet .xv-search{margin-top:18px}
.xv-tablet .xv-body{display:flex;flex-direction:column;gap:30px;margin-top:44px;justify-content:flex-end}
.xv-tablet .xv-cards{grid-template-columns:1fr 1fr;gap:24px;height:300px}
.xv-tablet .xv-card figcaption{display:block;font-size:14px}
.xv-phone{width:390px;height:844px;padding:58px 22px 40px;--g:12px;--nf:12px;--lg:11px;--c:36px;--cp:14px;--cf:14px;--sh:40px;--sf:13px;--hf:50px;--pf:15px;--bh:46px;--bf:14px;--bw:150px}
.xv-phone .xv-links,.xv-phone .xv-heart,.xv-phone .xv-cart-text{display:none}
.xv-phone .xv-cart{padding:0;background:none}.xv-phone .xv-cart .xv-ring{margin-right:0}
.xv-phone .xv-cats{margin-top:30px}.xv-phone .xv-search{margin-top:16px}
.xv-phone .xv-body{display:flex;flex-direction:column;gap:22px;margin-top:34px;justify-content:flex-end}
.xv-phone .xv-cards{display:flex;gap:14px;height:230px;margin-right:-22px}
.xv-phone .xv-card{flex:none;width:160px}.xv-phone .xv-card figcaption{display:block}

/* seo */
.svc-seo{font-family:Arial,sans-serif;font-size:11px}
.svc-seo-body{flex:1;justify-content:center;padding:14px;display:flex;flex-direction:column;gap:14px}
.svc-serp{padding:12px;border-radius:10px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1)}
.svc-serp-top{display:flex;align-items:center;gap:8px;margin-bottom:6px}
.svc-serp-top strong{display:block;color:#fff;font-size:11px}
.svc-serp-top small{display:block;color:rgba(255,255,255,.5);font-size:9.5px}
.svc-fav{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16);color:#fff;font-weight:700;font-size:11px}
.svc-rank{margin-left:auto;padding:2px 8px;border-radius:99px;background:#fff;color:#000;font-weight:700;font-size:10px}
.svc-serp h4{margin:0 0 3px;font-size:13px;font-weight:500;color:#8ab4f8}
.svc-serp p{margin:0;color:rgba(255,255,255,.62);line-height:1.45;font-size:10.5px}
.svc-rings{display:flex;justify-content:space-around}
.svc-ring{position:relative;width:70px;text-align:center}
.svc-ring svg{width:52px;height:52px;display:block;margin:0 auto;transform:rotate(-90deg)}
.svc-ring circle{fill:none;stroke-width:4;stroke-linecap:round}
.svc-ring-bg{stroke:rgba(255,255,255,.14)}
.svc-ring-fg{stroke:#fff;stroke-dasharray:100;stroke-dashoffset:100}
.svc-ring b{position:absolute;left:0;right:0;top:16px;font-size:13px;color:#fff}
.svc-ring small{display:block;margin-top:4px;color:rgba(255,255,255,.55);font-size:9.5px}
.svc-rows{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.svc-rows li{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;background:rgba(255,255,255,.06);color:rgba(255,255,255,.8)}
.svc-rows i{width:7px;height:7px;border-radius:50%;background:#fff;box-shadow:0 0 8px rgba(255,255,255,.8)}
.svc-seo .svc-serp,.svc-seo .svc-rank,.svc-seo .svc-rows li,.svc-seo .svc-ring-fg{animation-duration:11s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}
.svc-serp{animation-name:seo-serp}.svc-rank{animation-name:seo-rank}.svc-ring-fg{animation-name:seo-ring}
.svc-rows li.row0{animation-name:row0}.svc-rows li.row1{animation-name:row1}.svc-rows li.row2{animation-name:row2}.svc-rows li.row3{animation-name:row3}
@keyframes seo-serp{0%,2%{opacity:0;transform:translateY(8px)}8%,93%{opacity:1;transform:none}98%,100%{opacity:0}}
@keyframes seo-rank{0%,14%{opacity:0;transform:scale(.6)}20%,93%{opacity:1;transform:none}98%,100%{opacity:0}}
@keyframes seo-ring{0%,16%{stroke-dashoffset:100}38%,93%{stroke-dashoffset:var(--off)}98%,100%{stroke-dashoffset:100}}
${appear("row0", 40)}${appear("row1", 48)}${appear("row2", 56)}${appear("row3", 64)}

.svc-win[data-live="false"] *{animation-play-state:paused !important}

@media (min-width:1024px){
  .svc-wide .svc-seo-body{flex-direction:row;align-items:center;gap:28px;padding:22px}
  .svc-wide .svc-serp{flex:1.3}.svc-wide .svc-rings{flex:1.1}.svc-wide .svc-rows{flex:1.1}
}
@media (max-width:640px){.svc-stage{padding:12px}}
@media (max-width:420px){.svc-win{font-size:10px}.svc-gutter{width:26px;padding-right:6px}}
@media (prefers-reduced-motion:reduce){.svc-win *{animation:none !important}.svc-ring-fg{stroke-dashoffset:var(--off)}}
`;
