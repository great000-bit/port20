import { Fragment, useEffect, useRef, useState } from "react";
import { ArrowRight, Download } from "lucide-react";

const ROLES = ["Full-Stack Developer", "UI/UX Designer", "Brand Designer", "Video Editor"];

/** Splits a line into words that rise out of a mask one after another. */
function Line({ words, start }: { words: string[]; start: number }) {
  return (
    <span className="hx-line">
      {words.map((w, i) => (
        <Fragment key={w + i}>
          <span className="hx-mask">
            <span className="hx-word" style={{ ["--i" as string]: start + i }}>
              {w}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/** Characters of the name fade in with a small blur, then a light sweeps across. */
function NameChars({ text, start }: { text: string; start: number }) {
  return (
    <span className="hx-name" aria-hidden="true">
      {text.split("").map((c, i) => (
        <span className="hx-char" key={i} style={{ ["--c" as string]: start + i * 0.045 }}>
          {c === " " ? "\u00a0" : c}
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [role, setRole] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setRole((r) => (r + 1) % ROLES.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  // Soft light and avatar tilt that follow the pointer (desktop only).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !window.matchMedia("(hover: hover)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--px", `${(x + 0.5) * 100}%`);
        el.style.setProperty("--py", `${(y + 0.5) * 100}%`);
        el.style.setProperty("--tx", `${x * 14}px`);
        el.style.setProperty("--ty", `${y * 14}px`);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section id="hero" className="hx" ref={sectionRef} aria-label="Introduction">
      <style>{`
        .hx{position:relative;min-height:100svh;display:flex;align-items:center;justify-content:center;overflow:hidden;padding:120px clamp(20px,5vw,64px) 90px;background:var(--bg);--px:50%;--py:30%;--tx:0px;--ty:0px}
        .hx-aurora{position:absolute;inset:0;pointer-events:none;background:radial-gradient(520px circle at var(--px) var(--py),rgba(168,188,102,.16),transparent 65%)}
        .hx-blob{position:absolute;border-radius:50%;filter:blur(90px);opacity:.5;pointer-events:none;animation:hx-drift 16s ease-in-out infinite alternate}
        .hx-blob.a{width:42vw;height:42vw;left:-12vw;top:-14vw;background:rgba(95,107,31,.55)}
        .hx-blob.b{width:34vw;height:34vw;right:-10vw;bottom:-12vw;background:rgba(95,107,31,.35);animation-delay:-6s}
        @keyframes hx-drift{to{transform:translate(5vw,4vw) scale(1.12)}}
        .hx-grid{position:absolute;inset:0;pointer-events:none;opacity:.5;background-image:linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px);background-size:64px 64px;-webkit-mask-image:radial-gradient(ellipse at center,#000 18%,transparent 72%);mask-image:radial-gradient(ellipse at center,#000 18%,transparent 72%)}
        .hx-inner{position:relative;z-index:2;width:100%;max-width:880px;display:flex;flex-direction:column;align-items:center;text-align:center}
        .hx-avatar{position:relative;width:clamp(104px,14vw,136px);aspect-ratio:1;margin-bottom:clamp(22px,3.4vw,34px);transform:translate(var(--tx),var(--ty));transition:transform .25s ease-out;animation:hx-avatar .9s cubic-bezier(.22,1,.36,1) both}
        .hx-avatar img{position:relative;z-index:1;width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:top;border:3px solid var(--bg)}
        .hx-avatar:before{content:"";position:absolute;inset:-6px;border-radius:50%;background:conic-gradient(from 0deg,var(--accent-text),transparent 35%,var(--accent-text) 70%,transparent);animation:hx-spin 6s linear infinite}
        .hx-avatar:after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid var(--accent-text);opacity:0;animation:hx-pulse 2.8s ease-out 1.2s infinite}
        @keyframes hx-avatar{from{opacity:0;transform:scale(.6) translateY(16px);filter:blur(10px)}to{opacity:1;transform:none;filter:none}}
        @keyframes hx-spin{to{transform:rotate(360deg)}}
        @keyframes hx-pulse{0%{opacity:.55;transform:scale(1)}100%{opacity:0;transform:scale(1.35)}}
        .hx-title{font-family:Geist,Arial,sans-serif;font-weight:700;font-size:clamp(40px,8.2vw,86px);line-height:1.02;letter-spacing:-.045em;color:var(--fg);margin:0}
        .hx-line{display:block}
        .hx-mask{display:inline-block;overflow:hidden;vertical-align:top;padding:.08em .04em .16em;margin:-.08em -.04em -.16em}
        .hx-word{display:inline-block;transform:translateY(115%) rotate(4deg);transform-origin:left bottom;animation:hx-rise .85s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--i) * 95ms + 250ms)}
        @keyframes hx-rise{to{transform:none}}
        .hx-name{display:inline-block;color:var(--accent-text)}
        .hx-char{display:inline-block;opacity:0;filter:blur(8px);transform:translateY(.4em);animation:hx-char .7s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--c) * 1s)}
        @keyframes hx-char{to{opacity:1;filter:none;transform:none}}
        .hx-role{position:relative;height:1.5em;margin:clamp(18px,2.6vw,26px) 0 0;font:600 clamp(18px,2.6vw,28px)/1.5 Geist,Arial,sans-serif;color:var(--fg);overflow:hidden;min-width:min(320px,80vw);animation:hx-fade .8s ease 1.15s both}
        .hx-role span{position:absolute;left:0;right:0;opacity:0;transform:translateY(100%);transition:opacity .5s ease,transform .6s cubic-bezier(.22,1,.36,1)}
        .hx-role span.on{opacity:1;transform:none}
        .hx-role span.off{opacity:0;transform:translateY(-100%)}
        .hx-tag{margin:clamp(14px,2vw,20px) 0 0;max-width:560px;font:400 clamp(15px,1.7vw,18px)/1.65 Arial,sans-serif;color:var(--fg-muted);animation:hx-fade .9s ease 1.35s both}
        .hx-tag br+span{display:inline}
        .hx-actions{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:clamp(26px,3.6vw,38px);animation:hx-fade .9s ease 1.55s both}
        .hx-btn{display:inline-flex;align-items:center;gap:8px;padding:13px 22px;border-radius:999px;font:600 14px Arial,sans-serif;text-decoration:none;border:1px solid var(--border);color:var(--fg);transition:transform .2s,background .2s,border-color .2s}
        .hx-btn:hover{transform:translateY(-2px);border-color:var(--accent-text)}
        .hx-btn.primary{background:var(--accent);border-color:var(--accent);color:#fff}
        .hx-btn.primary:hover{filter:brightness(1.1)}
        @keyframes hx-fade{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
        .hx-cue{position:absolute;left:50%;bottom:28px;z-index:2;display:flex;flex-direction:column;align-items:center;gap:8px;transform:translateX(-50%);color:var(--fg-faint);font:600 10px Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase;animation:hx-fade .9s ease 2s both}
        .hx-cue i{width:1px;height:38px;background:linear-gradient(var(--accent-text),transparent);transform-origin:top;animation:hx-cue 1.8s ease-in-out infinite}
        @keyframes hx-cue{0%{transform:scaleY(0)}50%{transform:scaleY(1)}100%{transform:scaleY(1);opacity:0}}
        @media (max-width:640px){.hx{padding-top:104px;padding-bottom:84px}.hx-btn{padding:12px 18px;font-size:13px}}
        @media (prefers-reduced-motion:reduce){.hx *{animation:none!important;transition:none!important}.hx-word,.hx-char{transform:none!important;opacity:1!important;filter:none!important}.hx-role span:first-child{opacity:1;transform:none}}
      `}</style>

      <div className="hx-aurora" aria-hidden="true" />
      <div className="hx-blob a" aria-hidden="true" />
      <div className="hx-blob b" aria-hidden="true" />
      <div className="hx-grid" aria-hidden="true" />

      <div className="hx-inner">
        <div className="hx-avatar">
          <img src="/great-emman-wori-2026.webp" alt="Great Emman-Wori" width={136} height={136} loading="eager" fetchPriority="high" />
        </div>

        <h1 className="hx-title" aria-label="Hey, I'm Great Emman-Wori.">
          <span aria-hidden="true">
            <Line words={["Hey,", "I'm"]} start={0} />
            <span className="hx-line">
              <NameChars text="Great Emman-Wori." start={0.55} />
            </span>
          </span>
        </h1>

        <div className="hx-role" aria-live="polite">
          {ROLES.map((r, i) => (
            <span key={r} className={i === role ? "on" : i === (role + ROLES.length - 1) % ROLES.length ? "off" : ""}>
              {r}
            </span>
          ))}
        </div>

        <p className="hx-tag">
          Crafting fast websites, sharp interfaces and brands that sell.
          <br />
          <span>Student by day, builder by night.</span>
        </p>

        <div className="hx-actions">
          <a href="#works" className="hx-btn primary">
            View Work <ArrowRight size={14} />
          </a>
          <a href="#contact" className="hx-btn">
            Contact Me
          </a>
          <a href="/documents/great-emman-wori-cv.pdf" download="Great-Emman-Wori-Full-Stack-Developer-CV.pdf" className="hx-btn">
            <Download size={13} /> Download CV
          </a>
        </div>
      </div>

      <div className="hx-cue" aria-hidden="true">
        Scroll
        <i />
      </div>
    </section>
  );
}
