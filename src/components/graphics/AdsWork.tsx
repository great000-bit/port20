import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, X, GalleryHorizontal } from "lucide-react";

type Campaign = { id: string; title: string; tag: string; cover: string; slides: { src: string; alt: string }[] };

const CAMPAIGNS: Campaign[] = [
  {
    id: "zenlyfe",
    title: "Zenlyfe Wellness Ad Campaign",
    tag: "Ads design",
    cover: "/graphics/ads/zenlyfe-01.jpg",
    slides: [
      { src: "/graphics/ads/zenlyfe-01.jpg", alt: "Zenlyfe ad campaign overview" },
      { src: "/graphics/ads/zenlyfe-04.jpg", alt: "Zenlyfe product range ad, Your Daily Wellness Ritual" },
      { src: "/graphics/ads/zenlyfe-02.jpg", alt: "Zenlyfe Plant Protein ad, Your Daily Nutrition" },
      { src: "/graphics/ads/zenlyfe-03.jpg", alt: "Zenlyfe Green Tea ad, Reset from Within" },
      { src: "/graphics/ads/zenlyfe-05.jpg", alt: "Zenlyfe Daily Prebiotic Fiber ad" },
    ],
  },
  {
    id: "celloux",
    title: "Celloux Crypto App Ads",
    tag: "Ads design",
    cover: "/graphics/ads/celloux-02.jpg",
    slides: [
      { src: "/graphics/ads/celloux-02.jpg", alt: "Celloux ad, Rates Wey Dey sort ur Plenty Bills" },
      { src: "/graphics/ads/celloux-05.jpg", alt: "Celloux ad, Celloux owns the best rate" },
      { src: "/graphics/ads/celloux-06.jpg", alt: "Celloux ad, High Rate, Boss Moves Start with Better Rates" },
      { src: "/graphics/ads/celloux-01.jpg", alt: "Celloux ad, Alerts wey no dey let Pocket rest" },
      { src: "/graphics/ads/celloux-03.jpg", alt: "Celloux ad, Your dream life is one Celloux trade away" },
      { src: "/graphics/ads/celloux-04.jpg", alt: "Celloux ad, Trade Freely with Celloux" },
    ],
  },
];

function CarouselModal({ campaign, onClose }: { campaign: Campaign; onClose: () => void }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState<"forward" | "back">("forward");
  const [moving, setMoving] = useState(false);
  const lastLeft = useRef(0);
  const idleTimer = useRef<number>();
  const total = campaign.slides.length;

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    if (!el) return;
    const next = Math.max(0, Math.min(total - 1, i));
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }, [total]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goTo(index + 1);
      if (e.key === "ArrowLeft") goTo(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, goTo, index]);

  /* Observe the swipe: track direction and whether the user is mid-swipe */
  const onScroll = () => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const delta = el.scrollLeft - lastLeft.current;
    lastLeft.current = el.scrollLeft;
    if (Math.abs(delta) > 1) setDir(delta > 0 ? "forward" : "back");
    setMoving(true);
    window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setMoving(false), 450);
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  useEffect(() => () => window.clearTimeout(idleTimer.current), []);

  /* First card always points forward, last card always points back, the middle follows the user's last movement */
  const hintDir: "forward" | "back" = index === 0 ? "forward" : index === total - 1 ? "back" : dir;

  return createPortal(
    <div className="gx-ads-overlay" role="dialog" aria-modal="true" aria-label={`${campaign.title} carousel`} onClick={onClose}>
      <div className="gx-ads-modal" onClick={(e) => e.stopPropagation()}>
        <div className="gx-ads-top">
          <div>
            <p className="gx-ads-kicker">{campaign.tag}</p>
            <h3 className="gx-ads-title">{campaign.title}</h3>
          </div>
          <div className="gx-ads-top-right">
            <span className="gx-ads-count" aria-live="polite">{index + 1} / {total}</span>
            <button ref={closeRef} className="gx-ads-close" onClick={onClose} aria-label="Close carousel">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="gx-ads-stage">
          <button className="gx-ads-arrow gx-ads-prev" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous slide">
            <ChevronLeft size={22} />
          </button>
          <div className="gx-ads-track" ref={trackRef} onScroll={onScroll}>
            {campaign.slides.map((s, i) => (
              <div className="gx-ads-slide" key={s.src} aria-label={`Slide ${i + 1} of ${total}`}>
                <img src={s.src} alt={s.alt} draggable={false} loading={i < 2 ? "eager" : "lazy"} />
              </div>
            ))}
          </div>
          <button className="gx-ads-arrow gx-ads-next" onClick={() => goTo(index + 1)} disabled={index === total - 1} aria-label="Next slide">
            <ChevronRight size={22} />
          </button>
        </div>

        <div className={`gx-ads-hint gx-ads-hint-${hintDir}${moving ? " is-moving" : ""}`} aria-hidden="true" key={hintDir}>
          {hintDir === "back" && <ArrowLeft size={16} className="gx-ads-hint-arrow" />}
          <span>{hintDir === "back" ? "Swipe back" : "Swipe through"}</span>
          {hintDir === "forward" && <ArrowRight size={16} className="gx-ads-hint-arrow" />}
        </div>

        <div className="gx-ads-dots">
          {campaign.slides.map((s, i) => (
            <button key={s.src} className={i === index ? "on" : ""} onClick={() => goTo(i)} aria-label={`Go to slide ${i + 1}`} />
          ))}
        </div>
        <button className="gx-ads-leave" onClick={onClose}>Close carousel</button>
      </div>
    </div>,
    document.body,
  );
}

export default function AdsWork() {
  const [open, setOpen] = useState<string | null>(null);
  const campaign = CAMPAIGNS.find((c) => c.id === open);

  return (
    <>
      <style>{`
        .gx-grid-wrap { max-width: 1180px; margin: 0 auto; padding: 0 clamp(20px,5vw,64px) 112px; }
        .gx-grid-head { margin-bottom: 32px; }
        .gx-grid-kicker { color: var(--accent-text); font: 600 12px/1 Arial, sans-serif; letter-spacing: .11em; text-transform: uppercase; margin: 0 0 10px; }
        .gx-grid-title { font-family: Geist, Arial, sans-serif; font-weight: 700; font-size: clamp(26px,3vw,36px); letter-spacing: -.04em; color: var(--fg); margin: 0 0 10px; }
        .gx-grid-sub { font-family: Arial, sans-serif; font-size: 14px; color: var(--fg-muted); margin: 0; }
        .gx-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
        .gx-card { border-radius: 18px; overflow: hidden; background: var(--card-bg); border: 1px solid var(--card-border); transition: transform .28s ease, border-color .28s ease, box-shadow .28s ease; }
        .gx-card:hover { transform: translateY(-6px); border-color: var(--accent-border); box-shadow: 0 18px 42px rgba(0,0,0,.18); }
        .gx-card-media { aspect-ratio: 4 / 5; overflow: hidden; background: var(--bg-3); }
        .gx-card-img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform .45s ease; }
        .gx-card:hover .gx-card-img { transform: scale(1.025); }
        .gx-card-body { padding: 16px 18px 18px; }
        .gx-card-tag { display: inline-block; font-family: Arial, sans-serif; font-size: 11px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; color: var(--accent-text); margin-bottom: 7px; }
        .gx-card-title { font-family: Geist, Arial, sans-serif; font-weight: 600; font-size: 16px; line-height: 1.35; color: var(--fg); }
        .gx-ads-btn { display: inline-flex; align-items: center; gap: 8px; margin-top: 14px; padding: 10px 16px; border: none; border-radius: 999px; background: var(--accent); color: #fff; font: 600 13px Arial, sans-serif; cursor: pointer; transition: transform .2s, filter .2s; }
        .gx-ads-btn:hover { filter: brightness(1.1); transform: translateY(-1px); }
        @media (max-width: 860px) { .gx-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 520px) { .gx-grid { grid-template-columns: 1fr; gap: 16px; } .gx-card-media { aspect-ratio: 4 / 4.6; } }

        .gx-ads-overlay { position: fixed; inset: 0; z-index: 1000; display: flex; align-items: center; justify-content: center; padding: clamp(0px,2vw,24px); background: rgba(0,0,0,.86); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); animation: gx-ads-in .25s ease both; }
        @keyframes gx-ads-in { from { opacity: 0; } to { opacity: 1; } }
        .gx-ads-modal { position: relative; display: flex; flex-direction: column; width: min(1040px, 100%); height: min(94vh, 960px); padding: 18px clamp(14px,3vw,28px) 16px; border-radius: 22px; background: #0c0c0c; border: 1px solid rgba(255,255,255,.12); box-shadow: 0 30px 80px rgba(0,0,0,.6); color: #fff; font-family: Arial, sans-serif; }
        .gx-ads-top { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex: none; padding-bottom: 14px; }
        .gx-ads-kicker { margin: 0 0 6px; font: 600 11px/1 Arial, sans-serif; letter-spacing: .1em; text-transform: uppercase; color: rgba(255,255,255,.55); }
        .gx-ads-title { margin: 0; font: 700 clamp(16px,2.4vw,22px)/1.2 Geist, Arial, sans-serif; letter-spacing: -.02em; color: #fff; }
        .gx-ads-top-right { display: flex; align-items: center; gap: 12px; flex: none; }
        .gx-ads-count { font-size: 13px; color: rgba(255,255,255,.65); font-variant-numeric: tabular-nums; }
        .gx-ads-close { width: 44px; height: 44px; display: grid; place-items: center; border-radius: 50%; border: 1px solid rgba(255,255,255,.25); background: rgba(255,255,255,.1); color: #fff; cursor: pointer; transition: background .2s, transform .2s; }
        .gx-ads-close:hover { background: #fff; color: #000; transform: rotate(90deg); }
        .gx-ads-stage { position: relative; flex: 1; min-height: 0; }
        .gx-ads-track { display: flex; height: 100%; overflow-x: auto; overflow-y: hidden; scroll-snap-type: x mandatory; scrollbar-width: none; -webkit-overflow-scrolling: touch; overscroll-behavior-x: contain; border-radius: 14px; }
        .gx-ads-track::-webkit-scrollbar { display: none; }
        .gx-ads-slide { flex: 0 0 100%; height: 100%; display: flex; align-items: center; justify-content: center; scroll-snap-align: center; scroll-snap-stop: always; padding: 0 2px; }
        .gx-ads-slide img { max-width: 100%; max-height: 100%; width: auto; height: auto; object-fit: contain; border-radius: 12px; user-select: none; }
        .gx-ads-arrow { position: absolute; top: 50%; z-index: 2; width: 44px; height: 44px; margin-top: -22px; display: grid; place-items: center; border-radius: 50%; border: 1px solid rgba(255,255,255,.25); background: rgba(12,12,12,.7); backdrop-filter: blur(8px); color: #fff; cursor: pointer; transition: opacity .2s, background .2s; }
        .gx-ads-arrow:hover:not(:disabled) { background: #fff; color: #000; }
        .gx-ads-arrow:disabled { opacity: .25; cursor: default; }
        .gx-ads-prev { left: 10px; } .gx-ads-next { right: 10px; }
        .gx-ads-hint { flex: none; display: flex; align-items: center; justify-content: center; gap: 8px; padding-top: 12px; font: 600 13px Arial, sans-serif; letter-spacing: .02em; color: rgba(255,255,255,.8); transition: opacity .3s ease; }
        .gx-ads-hint.is-moving { opacity: 0; }
        .gx-ads-hint-arrow { animation: gx-ads-nudge 2.2s ease-in-out infinite; }
        @keyframes gx-ads-nudge {
          0% { transform: translateX(0); }
          12% { transform: translateX(12px); }
          25% { transform: translateX(0); }
          37% { transform: translateX(12px); }
          50% { transform: translateX(0); }
          100% { transform: translateX(0); }
        }
        .gx-ads-hint-back .gx-ads-hint-arrow { animation-name: gx-ads-nudge-back; }
        @keyframes gx-ads-nudge-back {
          0% { transform: translateX(0); }
          12% { transform: translateX(-12px); }
          25% { transform: translateX(0); }
          37% { transform: translateX(-12px); }
          50% { transform: translateX(0); }
          100% { transform: translateX(0); }
        }
        .gx-ads-dots { display: flex; justify-content: center; gap: 8px; flex: none; padding: 12px 0 4px; }
        .gx-ads-dots button { width: 8px; height: 8px; padding: 0; border: none; border-radius: 999px; background: rgba(255,255,255,.3); cursor: pointer; transition: width .25s, background .25s; }
        .gx-ads-dots button.on { width: 24px; background: #fff; }
        .gx-ads-leave { flex: none; align-self: center; margin-top: 8px; padding: 10px 22px; border-radius: 999px; border: 1px solid rgba(255,255,255,.25); background: transparent; color: #fff; font: 600 13px Arial, sans-serif; cursor: pointer; transition: background .2s, color .2s; }
        .gx-ads-leave:hover { background: #fff; color: #000; }
        @media (max-width: 640px) { .gx-ads-overlay { padding: 0; } .gx-ads-modal { height: 100dvh; border-radius: 0; border: none; padding: 14px 12px 12px; } .gx-ads-arrow { display: none; } }
        @media (prefers-reduced-motion: reduce) { .gx-ads-overlay { animation: none; } .gx-ads-hint-arrow { animation: none; } .gx-ads-track { scroll-behavior: auto; } }
      `}</style>

      <section id="gx-content" className="gx-grid-wrap" aria-label="Ads design work">
        <div className="gx-grid-head" data-aos="fade-up">
          <p className="gx-grid-kicker">Selected work</p>
          <h2 className="gx-grid-title">Ads design</h2>
          <p className="gx-grid-sub">Product ads and campaign creatives designed to sell.</p>
        </div>
        <div className="gx-grid">
          {CAMPAIGNS.map((c) => (
            <article key={c.id} className="gx-card" data-aos="fade-up">
              <div className="gx-card-media"><img className="gx-card-img" src={c.cover} alt={c.title} loading="eager" /></div>
              <div className="gx-card-body">
                <span className="gx-card-tag">{c.tag}</span>
                <div className="gx-card-title">{c.title}</div>
                <button className="gx-ads-btn" onClick={() => setOpen(c.id)}>
                  <GalleryHorizontal size={15} /> View carousel
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
      {campaign && <CarouselModal campaign={campaign} onClose={() => setOpen(null)} />}
    </>
  );
}
