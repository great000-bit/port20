import { motion } from "framer-motion";
import { useState } from "react";
import CountUp from "../components/social/CountUp";
import ScreenshotViewer, { type Shot } from "../components/social/ScreenshotViewer";
import {
  ArrowUpRight, BarChart3, Eye, Heart, Instagram, MessageCircle, Send,
} from "lucide-react";
import Seo from "../components/Seo";
import SubNav from "../components/SubNav";
import SubHero from "../components/SubHero";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } } };

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const pricingPackages = [
  {
    name: "Starter",
    price: "₦250,000",
    description: "For small businesses and startups looking to establish a consistent social media presence.",
    cta: "Get Started",
    deliverables: ["Social media account management", "8 social media posts monthly", "8 story updates monthly", "Content planning and scheduling", "Basic graphic design", "Monthly performance report"],
  },
  {
    name: "Growth",
    price: "₦500,000",
    description: "For businesses looking to increase engagement, improve visibility and build a stronger online presence.",
    cta: "Choose Growth",
    recommended: true,
    deliverables: ["Management of up to 2 social media platforms", "12 to 16 social media posts monthly", "Regular story updates", "Content strategy and calendar", "Graphic design", "Short-form video editing", "Community engagement", "Monthly analytics and performance reporting"],
  },
  {
    name: "Premium",
    price: "₦750,000",
    description: "For established businesses and brands seeking comprehensive social media management and consistent growth.",
    cta: "Let’s Discuss",
    deliverables: ["Management of up to 3 social media platforms", "20 to 24 social media posts monthly", "Regular stories and reels", "Advanced content strategy", "Professional graphic design", "Video editing", "Community management", "Audience engagement and growth strategy", "Monthly performance reports", "Strategy review and optimisation"],
  },
];
const stripStats = [
  { value: "18.6K", label: "Threads views", note: "30 days, Nov 11 to Dec 10" },
  { value: "17,238", label: "X impressions", note: "One featured client post" },
  { value: "1,137", label: "Instagram followers", note: "@creative_emman" },
  { value: "+279.7%", label: "Instagram views", note: "vs Nov 10" },
];

const contentMix = [
  { label: "Posts", value: 790, share: 67, color: "#a8bc66" },
  { label: "Stories", value: 296, share: 25, color: "#e8e6dc" },
  { label: "Reels", value: 91, share: 8, color: "#6f7d2a" },
];

const topThreads = [
  { title: "Who can i make a FREE Design for ?", views: "878", likes: "3", replies: "2" },
  { title: "A fresh identity for Pristclean.", views: "473", likes: "12", replies: "1" },
];

const instagramShots: Shot[] = [
  { key: "profile", label: "Profile", src: "/social-evidence/instagram-profile.webp", alt: "Instagram profile for creative_emman showing 62 posts and 1,137 followers" },
  { key: "dashboard", label: "Dashboard", src: "/social-evidence/instagram-dashboard.webp", alt: "Instagram professional dashboard showing 1,177 views, 220 viewers and views by content type", tall: true },
];
const threadsShots: Shot[] = [
  { key: "profile", label: "Profile", src: "/social-evidence/threads-profile.webp", alt: "Threads profile for creative_emman with 570 followers and 18.6K recent views" },
  { key: "insights", label: "Insights", src: "/social-evidence/threads-insights.webp", alt: "Threads insights showing 18.6K views, 312 interactions, 560 followers and top content", tall: true },
  { key: "recent", label: "Recent views", src: "/social-evidence/threads-recent-views.webp", alt: "Threads recent views card showing 18.6K views for 30 days", card: true },
];
const xShots: Shot[] = [
  { key: "analytics", label: "Post analytics", src: "/social-evidence/x-post-analytics.webp", alt: "X post analytics showing 17,238 impressions and 491 engagements", tall: true },
  { key: "profile", label: "Profile", src: "/social-evidence/x-profile.webp", alt: "X profile for the Chelsea community account Zara Elise CFC with 1.3K followers" },
];

function Donut() {
  const total = contentMix.reduce((t, c) => t + c.value, 0);
  let offset = 0;
  return (
    <div className="sm-donut-wrap">
      <div className="sm-donut">
        <svg viewBox="0 0 120 120" role="img" aria-label="Instagram views by content type: posts 67%, stories 25%, reels 8%">
          <circle cx="60" cy="60" r="48" pathLength={100} className="sm-donut-bg" />
          {contentMix.map((c) => {
            const len = (c.value / total) * 100;
            const seg = (
              <motion.circle
                key={c.label}
                cx="60" cy="60" r="48" pathLength={100}
                className="sm-donut-seg"
                stroke={c.color}
                strokeDashoffset={-offset}
                initial={{ strokeDasharray: "0 100" }}
                whileInView={{ strokeDasharray: `${Math.max(len - 1.2, 0)} ${100 - Math.max(len - 1.2, 0)}` }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 + offset / 140 }}
              />
            );
            offset += len;
            return seg;
          })}
        </svg>
        <div className="sm-donut-center"><strong><CountUp value="1,177"/></strong><span>views</span></div>
      </div>
      <ul className="sm-legend">
        {contentMix.map((c) => (
          <li key={c.label}>
            <i style={{ background: c.color }} />
            <span>{c.label}</span>
            <b><CountUp value={String(c.value)} /></b>
            <em>{c.share}%</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetricTile({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <motion.div className="sm-metric" variants={rise}>
      <strong><CountUp value={value} /></strong>
      <span>{label}</span>
      {note && <small>{note}</small>}
    </motion.div>
  );
}

export default function SocialMedia() {
  const [selectedPackage, setSelectedPackage] = useState<string | undefined>();
  const xEngagementRate = ((491 / 17238) * 100).toFixed(1);

  return (
    <div className="sm-page">
      <Seo page="socialMedia" />
      <style>{`
        .sm-page{background:#000;color:#f5f5f5;min-height:100vh;overflow:hidden;isolation:isolate}
        .sm-page .sh-section{background:#000!important}
        .sm-page .sh-glow{background:radial-gradient(ellipse,rgba(255,255,255,.045),transparent 70%)!important}
        .sm-page *{box-sizing:border-box}
        .sm-page .sm-section.alt{background:#000!important}
        .sm-wrap{width:min(1280px,calc(100% - 48px));margin-inline:auto}
        .sm-section{padding:clamp(54px,7vw,88px) 0;position:relative}
        .sm-section.alt{background:#000}
        .sm-case{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:clamp(22px,4vw,54px);align-items:start}
        .sm-case.reverse{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)}
                .sm-case-copy{min-width:0}
        .sm-case-head{display:flex;align-items:center;gap:12px;margin-bottom:20px}
        .sm-platform-icon{width:42px;height:42px;border:1px solid rgba(255,255,255,.14);border-radius:14px;display:grid;place-items:center;color:#fff;background:linear-gradient(145deg,rgba(255,255,255,.12),rgba(255,255,255,.025));box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 10px 26px rgba(0,0,0,.42);backdrop-filter:blur(18px)}
        .sm-platform-name{font:600 18px Geist,Arial,sans-serif;letter-spacing:-.03em}
        .sm-platform-sub{display:block;color:var(--fg-faint);font:11px Arial,sans-serif;margin-top:4px}
        .sm-description{font:14px/1.8 Arial,sans-serif;color:rgba(255,255,255,.7);margin:0 0 22px;max-width:620px}
        .sm-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:22px 0}
        .sm-metric{position:relative;isolation:isolate;overflow:hidden;padding:18px;border:1px solid rgba(255,255,255,.13);border-radius:17px;background:linear-gradient(145deg,rgba(255,255,255,.105),rgba(255,255,255,.025) 48%,rgba(255,255,255,.045));min-height:102px;backdrop-filter:blur(28px) saturate(145%);-webkit-backdrop-filter:blur(28px) saturate(145%);box-shadow:inset 0 1px 0 rgba(255,255,255,.16),inset 0 -1px 0 rgba(255,255,255,.035),0 18px 44px rgba(0,0,0,.5),0 0 22px rgba(255,255,255,.025);transition:transform .4s cubic-bezier(.2,.8,.2,1),border-color .4s,box-shadow .4s}
        .sm-metric:before{content:"";position:absolute;inset:-45% -30%;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 28% 28%,rgba(255,255,255,.19),transparent 32%),radial-gradient(ellipse at 72% 62%,rgba(255,255,255,.08),transparent 34%);filter:blur(13px);opacity:.65;transition:transform .8s,opacity .5s}
        .sm-metric:hover{transform:translateY(-5px);border-color:rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 24px 55px rgba(0,0,0,.62),0 0 30px rgba(255,255,255,.055)}
        .sm-metric:hover:before{transform:translate3d(5%,4%,0) scale(1.08);opacity:1}
        .sm-metric strong{display:block;font:650 clamp(23px,3vw,31px)/1 Geist,Arial,sans-serif;letter-spacing:-.055em;color:var(--fg)}
        .sm-metric span{display:block;margin-top:9px;color:var(--fg-muted);font:12px Arial,sans-serif}
        .sm-metric small{display:block;margin-top:6px;color:var(--accent-text);font:10px Arial,sans-serif}
        .sm-work-list{display:grid;gap:11px;margin:24px 0 0;padding:0;list-style:none}
        .sm-work-list li{display:flex;gap:10px;align-items:flex-start;color:var(--fg-muted);font:13px/1.6 Arial,sans-serif}
        .sm-work-list svg{color:var(--accent-text);flex:none;margin-top:1px}
        .sv{position:relative;isolation:isolate;margin:0;border:1px solid rgba(255,255,255,.15);border-radius:22px;overflow:hidden;--mx:50%;--my:30%;background:linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.018));box-shadow:inset 0 1px 0 rgba(255,255,255,.17),0 28px 70px rgba(0,0,0,.62),0 0 34px rgba(255,255,255,.035);backdrop-filter:blur(26px) saturate(140%);-webkit-backdrop-filter:blur(26px) saturate(140%);transition:border-color .5s,box-shadow .5s}
        .sv:before{content:"";position:absolute;inset:0;z-index:3;pointer-events:none;background:radial-gradient(360px circle at var(--mx) var(--my),rgba(168,188,102,.13),transparent 62%);opacity:0;transition:opacity .4s}
        .sv:hover{border-color:rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 34px 82px rgba(0,0,0,.72),0 0 44px rgba(168,188,102,.07)}
        .sv:hover:before{opacity:1}
        .sv-top{height:44px;display:flex;align-items:center;gap:9px;padding:0 14px;border-bottom:1px solid rgba(255,255,255,.1);font:600 11px Arial,sans-serif;letter-spacing:.08em;color:rgba(255,255,255,.8)}
        .sv-dot{width:7px;height:7px;border-radius:50%;background:var(--accent-text);box-shadow:0 0 10px var(--accent-text);animation:sv-pulse 2.2s ease-in-out infinite}
        @keyframes sv-pulse{50%{opacity:.35}}
        .sv-note{margin-left:auto;color:var(--fg-faint);font-weight:400;letter-spacing:0;font-size:10px}
        .sv-tabs{display:flex;gap:6px;padding:12px 14px 0;flex-wrap:wrap}
        .sv-tabs button{position:relative;border:none;background:transparent;color:rgba(255,255,255,.55);font:600 12px Arial,sans-serif;padding:8px 14px;border-radius:99px;cursor:pointer;transition:color .25s}
        .sv-tabs button span{position:relative;z-index:1}
        .sv-tabs button:hover,.sv-tabs button.on{color:#fff}
        .sv-pill{position:absolute;inset:0;border-radius:99px;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.18);box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}
        .sv-stage{position:relative;padding:12px 14px 6px}
        .sv-scroll{position:relative;border-radius:14px;overflow:hidden;background:#050505;border:1px solid rgba(255,255,255,.1)}
        .sv-scroll[hidden]{display:none}
        .sv-scroll.is-active{animation:sv-in .2s ease both}
        @keyframes sv-in{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
        .sv-scroll.tall img{-webkit-mask-image:linear-gradient(#000 93%,transparent);mask-image:linear-gradient(#000 93%,transparent)}
        .sv-scroll.card{display:grid;place-items:center;padding:clamp(18px,5vw,34px);background:radial-gradient(circle at 50% 38%,rgba(168,188,102,.14),transparent 62%),#050505}
        .sv-scroll.card[hidden]{display:none}
        .sv-scroll.card img{width:min(100%,430px);filter:drop-shadow(0 26px 50px rgba(0,0,0,.65))}
        .sv-scroll.tall{max-height:clamp(440px,66vh,620px);overflow-y:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.25) transparent}
        .sv-scroll img{display:block;width:100%;height:auto;cursor:zoom-in;image-rendering:auto}
        .sv-scan{position:absolute;left:0;right:0;top:-35%;height:30%;pointer-events:none;animation:sv-scan 1s ease-in-out .1s both;background:linear-gradient(180deg,transparent,rgba(168,188,102,.22) 55%,rgba(255,255,255,.12) 80%,transparent);filter:blur(10px);mix-blend-mode:screen}
        @keyframes sv-scan{from{top:-35%}to{top:135%}}
        .sv-zoom{position:absolute;right:26px;top:24px;z-index:4;display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:99px;border:1px solid rgba(255,255,255,.22);background:rgba(10,10,10,.7);backdrop-filter:blur(10px);color:#fff;font:600 11px Arial,sans-serif;cursor:pointer;transition:background .2s,color .2s}
        .sv-zoom:hover{background:#fff;color:#000}
        .sv-hint{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);z-index:4;padding:6px 12px;border-radius:99px;background:rgba(10,10,10,.72);border:1px solid rgba(255,255,255,.16);color:rgba(255,255,255,.8);font:600 10px Arial,sans-serif;pointer-events:none;animation:sv-bob 2.4s ease-in-out infinite}
        @keyframes sv-bob{50%{transform:translate(-50%,-4px)}}
        .sv figcaption{padding:10px 14px 13px;color:rgba(255,255,255,.55);font:10px/1.5 Arial,sans-serif}
        .sv-lightbox{position:fixed;inset:0;z-index:1000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:20px;background:rgba(0,0,0,.9);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);animation:sv-fade .25s ease both}
        @keyframes sv-fade{from{opacity:0}to{opacity:1}}
        .sv-lightbox-close{position:absolute;top:16px;right:16px;z-index:2;width:46px;height:46px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(255,255,255,.12);color:#fff;cursor:pointer}
        .sv-lightbox-close:hover{background:#fff;color:#000}
        .sv-lightbox-scroll{width:min(720px,100%);max-height:calc(100dvh - 110px);overflow-y:auto;border-radius:16px;border:1px solid rgba(255,255,255,.14);background:#050505}
        .sv-lightbox-scroll img{display:block;width:100%;height:auto}
        .sv-lightbox-cap{margin:0;color:rgba(255,255,255,.6);font:11px Arial,sans-serif}
        .sm-cv-card{display:flex;align-items:center;justify-content:space-between;gap:28px;padding:clamp(24px,4vw,38px);border:1px solid rgba(255,255,255,.16);border-radius:22px;background:linear-gradient(135deg,rgba(255,255,255,.105),rgba(255,255,255,.025) 58%,rgba(168,188,102,.07));box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 24px 60px rgba(0,0,0,.45);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px)}
        .sm-cv-copy{max-width:650px}
        .sm-cv-kicker{display:block;margin-bottom:10px;color:var(--accent-text);font:600 10px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}
        .sm-cv-card h2{margin:0 0 10px;color:#fff;font:650 clamp(22px,3vw,30px)/1.15 Geist,Arial,sans-serif;letter-spacing:-.04em}
        .sm-cv-card p{margin:0;color:rgba(255,255,255,.68);font:13px/1.7 Arial,sans-serif}
        .sm-cv-meta{display:block;margin-top:12px;color:rgba(255,255,255,.4);font:10px Arial,sans-serif}
        .sm-cv-download{display:inline-flex;align-items:center;justify-content:center;gap:9px;flex:none;padding:13px 18px;border:1px solid rgba(255,255,255,.2);border-radius:12px;background:rgba(168,188,102,.16);color:#fff;text-decoration:none;font:600 12px Arial,sans-serif;transition:transform .25s,border-color .25s,background .25s}
        .sm-cv-download:hover{transform:translateY(-2px);border-color:rgba(168,188,102,.6);background:rgba(168,188,102,.24)}
        @media(max-width:600px){.sm-cv-card{align-items:flex-start;flex-direction:column;gap:20px}.sm-cv-download{width:100%}}
        .sm-pricing-head{max-width:700px;margin:0 0 30px}
        .sm-pricing-kicker{display:block;margin-bottom:10px;color:var(--accent-text);font:600 10px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase}
        .sm-pricing-head h2{margin:0 0 10px;color:#fff;font:650 clamp(28px,4vw,40px)/1.12 Geist,Arial,sans-serif;letter-spacing:-.045em}
        .sm-pricing-head p{margin:0;color:rgba(255,255,255,.68);font:13px/1.75 Arial,sans-serif}
        .sm-pricing-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;align-items:stretch}
        .sm-price-card{position:relative;display:flex;flex-direction:column;min-width:0;padding:24px 21px 21px;border:1px solid rgba(255,255,255,.14);border-radius:19px;background:linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.018));box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 20px 48px rgba(0,0,0,.42);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);transition:transform .35s,border-color .35s,box-shadow .35s}
        .sm-price-card:hover{transform:translateY(-4px);border-color:rgba(255,255,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 26px 58px rgba(0,0,0,.55)}
        .sm-price-card.recommended{border-color:rgba(168,188,102,.42)}
        .sm-price-recommended{align-self:flex-start;margin:-3px 0 14px;padding:5px 9px;border:1px solid rgba(168,188,102,.35);border-radius:99px;background:rgba(168,188,102,.1);color:var(--accent-text);font:600 9px Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase}
        .sm-price-name{margin:0;color:#fff;font:650 19px/1.2 Geist,Arial,sans-serif;letter-spacing:-.025em}
        .sm-price-amount{display:block;margin:13px 0 10px;color:#fff;font:650 clamp(27px,3vw,34px)/1 Geist,Arial,sans-serif;letter-spacing:-.055em;white-space:nowrap}
        .sm-price-description{min-height:64px;margin:0 0 18px;color:rgba(255,255,255,.65);font:12px/1.65 Arial,sans-serif}
        .sm-price-divider{height:1px;margin:0 0 17px;background:rgba(255,255,255,.11)}
        .sm-price-list{display:grid;gap:11px;margin:0 0 24px;padding:0;list-style:none}
        .sm-price-list li{display:flex;gap:9px;align-items:flex-start;color:rgba(255,255,255,.76);font:12px/1.5 Arial,sans-serif}
        .sm-price-check{flex:none;margin-top:1px;color:var(--accent-text);font-size:13px;line-height:1}
        .sm-price-cta{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:45px;margin-top:auto;padding:11px 14px;border:1px solid rgba(255,255,255,.2);border-radius:10px;background:rgba(255,255,255,.07);color:#fff;text-decoration:none;text-align:center;font:600 12px Arial,sans-serif;transition:background .25s,border-color .25s,transform .25s}
        .sm-price-cta:hover{transform:translateY(-2px);border-color:rgba(168,188,102,.55);background:rgba(168,188,102,.16)}
        .sm-price-card.recommended .sm-price-cta{border-color:rgba(168,188,102,.42);background:rgba(168,188,102,.13)}
        @media(max-width:900px){.sm-pricing-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:600px){.sm-pricing-grid{grid-template-columns:1fr}.sm-price-card{padding:22px 19px}.sm-price-description{min-height:0}.sm-price-amount{font-size:32px}}
        .sm-page .cu{display:inline!important;margin:0!important;font:inherit!important;color:inherit!important;letter-spacing:inherit!important}
        .sm-strip-wrap{padding:6px 0 0}
        .sm-strip{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
        .sm-strip-item{position:relative;overflow:hidden;padding:20px;border-radius:18px;border:1px solid rgba(255,255,255,.13);background:linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.02));backdrop-filter:blur(26px);-webkit-backdrop-filter:blur(26px);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 18px 44px rgba(0,0,0,.5)}
        .sm-strip-item:after{content:"";position:absolute;left:20px;right:20px;bottom:0;height:2px;border-radius:2px;background:linear-gradient(90deg,var(--accent-text),transparent)}
        .sm-strip-item strong{display:block;font:650 clamp(26px,3.4vw,38px)/1 Geist,Arial,sans-serif;letter-spacing:-.055em;color:#fff}
        .sm-strip-item span{display:block;margin-top:10px;color:rgba(255,255,255,.82);font:600 12px Arial,sans-serif}
        .sm-strip-item small{display:block;margin-top:5px;color:var(--fg-faint);font:10px Arial,sans-serif}
        .sm-donut-wrap{display:flex;align-items:center;gap:26px;margin-top:6px;padding:18px;border:1px solid rgba(255,255,255,.12);border-radius:18px;background:linear-gradient(145deg,rgba(255,255,255,.07),rgba(255,255,255,.015));backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px)}
        .sm-donut{position:relative;width:150px;height:150px;flex:none}
        .sm-donut svg{width:100%;height:100%;transform:rotate(-90deg)}
        .sm-donut circle{fill:none;stroke-width:13}
        .sm-donut-bg{stroke:rgba(255,255,255,.08)}
        .sm-donut-seg{stroke-linecap:butt}
        .sm-donut-center{position:absolute;inset:0;display:grid;place-content:center;text-align:center}
        .sm-donut-center strong{font:650 22px Geist,Arial,sans-serif;letter-spacing:-.04em;color:#fff}
        .sm-donut-center span{color:var(--fg-muted);font:11px Arial,sans-serif}
        .sm-legend{list-style:none;margin:0;padding:0;display:grid;gap:12px;flex:1;min-width:0}
        .sm-legend li{display:grid;grid-template-columns:10px 1fr auto 38px;gap:10px;align-items:center;font:12px Arial,sans-serif;color:var(--fg-muted)}
        .sm-legend i{width:10px;height:10px;border-radius:3px}
        .sm-legend b{color:#fff;font-weight:600}
        .sm-legend em{font-style:normal;text-align:right;color:var(--accent-text)}
        .sm-top{margin-top:4px;display:grid;gap:10px}
        .sm-top-title{display:flex;align-items:center;gap:8px;margin:0;color:rgba(255,255,255,.85);font:600 12px Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase}
        .sm-top-card{padding:15px 16px;border:1px solid rgba(255,255,255,.12);border-radius:15px;background:linear-gradient(145deg,rgba(255,255,255,.08),rgba(255,255,255,.015));backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
        .sm-top-card p{margin:0 0 10px;color:#fff;font:600 14px/1.4 Geist,Arial,sans-serif}
        .sm-top-card div{display:flex;gap:18px;color:var(--fg-muted);font:12px Arial,sans-serif}
        .sm-top-card span{display:inline-flex;align-items:center;gap:6px}
        .sm-top-card svg{color:var(--accent-text)}
        .sm-bars{display:grid;gap:15px;margin-top:26px}
        .sm-bar-row{display:grid;grid-template-columns:72px 1fr 44px;gap:12px;align-items:center;font:12px Arial,sans-serif;color:var(--fg-muted)}
        .sm-bar-track{height:8px;border-radius:99px;background:var(--border);overflow:hidden}
        .sm-bar-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,var(--accent),var(--accent-text));transform-origin:left}
        .sm-account-link{display:inline-flex;align-items:center;gap:8px;margin-top:24px;color:var(--accent-text);font:600 13px Arial,sans-serif;text-decoration:none}
        .sm-account-link:hover{gap:12px}
        .sm-highlight{position:relative;overflow:hidden;display:flex;gap:12px;padding:17px;border:1px solid rgba(255,255,255,.13);border-radius:16px;background:linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.02));margin-top:20px;backdrop-filter:blur(24px) saturate(140%);-webkit-backdrop-filter:blur(24px) saturate(140%);box-shadow:inset 0 1px 0 rgba(255,255,255,.13),0 18px 40px rgba(0,0,0,.42)}
        .sm-highlight svg{flex:none;color:var(--accent-text)}
        .sm-highlight p{margin:0;color:var(--fg-muted);font:12px/1.7 Arial,sans-serif}
        @media(max-width:900px){.sm-case,.sm-case.reverse{grid-template-columns:1fr}.sm-case.reverse .sv{order:0}.sm-strip{grid-template-columns:repeat(2,minmax(0,1fr))}}
        @media(max-width:600px){.sm-wrap{width:calc(100% - 36px)}.sm-section{padding:64px 0}.sm-heading{margin-bottom:25px}.sm-heading h2{font-size:34px}.sm-metrics{gap:8px}.sm-metric{padding:14px;min-height:92px}.sm-metric strong{font-size:25px}.sm-bar-row{grid-template-columns:58px 1fr 36px;gap:8px}.sv{border-radius:16px}.sm-donut-wrap{flex-direction:column;align-items:stretch}.sm-donut{margin:0 auto}.sm-strip-item{padding:16px}.sm-zoom{right:22px}}
        @media(prefers-reduced-motion:reduce){.sm-page *,.sv-lightbox{scroll-behavior:auto!important;transition:none!important;animation:none!important}.sv-scan{display:none}}
      `}</style>

      <SubNav current="social" badge="Social Media" />
      <main>
        <SubHero
          id="sm-hero"
          badge="Available for social media management"
          lineOne="I'm Great Emman-Wori"
          lineTwoPre="I build "
          lineTwoBold="social presence that connects,"
          lineThree="and content that drives growth."
          subtitle="I plan content, shape brand communication and use platform insights to help businesses build a consistent, engaging social presence."
          workHref="#sm-work"
          workLabel="View Work"
          imgAlt="Great Emman-Wori, Social Media Manager"
        />

        <section className="sm-strip-wrap" aria-label="Highlights">
          <div className="sm-wrap">
            <motion.div className="sm-strip" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              {stripStats.map((m) => (
                <motion.div className="sm-strip-item" variants={rise} key={m.label}>
                  <strong><CountUp value={m.value} /></strong>
                  <span>{m.label}</span>
                  <small>{m.note}</small>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="sm-section" id="sm-work">
          <div className="sm-wrap">
            <motion.article className="sm-case" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              <div className="sm-case-copy">
                <motion.div className="sm-case-head" variants={rise}>
                  <span className="sm-platform-icon"><Instagram size={21}/></span>
                  <div><span className="sm-platform-name">Instagram</span><span className="sm-platform-sub">@creative_emman · 30-day account performance</span></div>
                </motion.div>
                <motion.p className="sm-description" variants={rise}>The account recorded 1,177 views from 220 viewers in 30 days, up 279.7% on the previous period. Views from followers grew 2,482.9%, and posts carried most of the reach.</motion.p>
                <motion.div className="sm-metrics" variants={stagger}>
                  <MetricTile value="1,137" label="Followers" note="Current, from profile" />
                  <MetricTile value="1,177" label="Views" note="+279.7% vs Nov 10" />
                  <MetricTile value="220" label="Viewers" note="+223.5% vs Nov 10" />
                  <MetricTile value="904" label="Follower views" note="+2,482.9% vs Nov 10" />
                </motion.div>
                <motion.div variants={rise}><Donut /></motion.div>
              </div>
              <motion.div variants={rise}><ScreenshotViewer label="INSTAGRAM" shots={instagramShots} /></motion.div>
            </motion.article>
          </div>
        </section>

        <section className="sm-section alt">
          <div className="sm-wrap">
            <motion.article className="sm-case reverse" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              <div className="sm-case-copy">
                <motion.div className="sm-case-head" variants={rise}>
                  <span className="sm-platform-icon"><MessageCircle size={21}/></span>
                  <div><span className="sm-platform-name">Threads</span><span className="sm-platform-sub">@creative_emman · Nov 11 to Dec 10, 2026</span></div>
                </motion.div>
                <motion.p className="sm-description" variants={rise}>The account reached 18.6K views in 30 days with 312 interactions. Daily views climbed sharply toward the end of the period, and the top posts are shown below.</motion.p>
                <motion.div className="sm-metrics" variants={stagger}>
                  <MetricTile value="18.6K" label="Views" note="30-day total" />
                  <MetricTile value="570" label="Followers" note="Current, from profile" />
                  <MetricTile value="312" label="Interactions" note="30-day period" />
                  <MetricTile value="878" label="Top post views" note="Single post" />
                </motion.div>
                <motion.div className="sm-top" variants={stagger}>
                  <p className="sm-top-title"><BarChart3 size={15}/> Top content</p>
                  {topThreads.map((t) => (
                    <motion.div className="sm-top-card" variants={rise} key={t.title}>
                      <p>{t.title}</p>
                      <div><span><Eye size={14}/> <CountUp value={t.views} /></span><span><Heart size={14}/> <CountUp value={t.likes} /></span><span><MessageCircle size={14}/> <CountUp value={t.replies} /></span></div>
                    </motion.div>
                  ))}
                </motion.div>
                <motion.a variants={rise} className="sm-account-link" href="https://www.threads.net/@creative_emman" target="_blank" rel="noopener noreferrer">View Threads profile <ArrowUpRight size={15}/></motion.a>
              </div>
              <motion.div variants={rise}><ScreenshotViewer label="THREADS" shots={threadsShots} /></motion.div>
            </motion.article>
          </div>
        </section>

        <section className="sm-section">
          <div className="sm-wrap">
            <motion.article className="sm-case" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              <div className="sm-case-copy">
                <motion.div className="sm-case-head" variants={rise}>
                  <span className="sm-platform-icon"><Send size={21}/></span>
                  <div><span className="sm-platform-name">X client account</span><span className="sm-platform-sub">@zaraelisecfc · Featured post</span></div>
                </motion.div>
                <motion.p className="sm-description" variants={rise}>For Zara Elise's Chelsea community, this post opened with a simple morning question. It generated 17,238 impressions and 491 engagements, including 54 replies and 39 reposts.</motion.p>
                <motion.div className="sm-metrics" variants={stagger}>
                  <MetricTile value="17,238" label="Impressions" note="Featured client post" />
                  <MetricTile value="491" label="Engagements" note={xEngagementRate + "% of impressions"} />
                  <MetricTile value="54" label="Replies" note="Conversation activity" />
                  <MetricTile value="39" label="Reposts" note="Audience sharing" />
                  <MetricTile value="116" label="Likes" note="Post reactions" />
                  <MetricTile value="121" label="Detail expands" note="People who opened the post" />
                </motion.div>
                <motion.div className="sm-bars" variants={rise}>
                  {[
                    { label: "Likes", value: 116 },
                    { label: "Replies", value: 54 },
                    { label: "Reposts", value: 39 },
                  ].map((item) => (
                    <div className="sm-bar-row" key={item.label}>
                      <span>{item.label}</span>
                      <div className="sm-bar-track"><motion.div className="sm-bar-fill" initial={{ width: 0 }} whileInView={{ width: (item.value / 116) * 100 + "%" }} viewport={{ once: true }} transition={{ duration: 1.1, ease: "easeOut" }} style={{ height: "100%" }} /></div>
                      <span><CountUp value={String(item.value)} /></span>
                    </div>
                  ))}
                </motion.div>
                <motion.a variants={rise} className="sm-account-link" href="https://x.com/zaraelisecfc" target="_blank" rel="noopener noreferrer">View client X account <ArrowUpRight size={15}/></motion.a>
              </div>
              <motion.div variants={rise}><ScreenshotViewer label="X" shots={xShots} /></motion.div>
            </motion.article>
          </div>
        </section>

        <section className="sm-section sm-pricing-section" aria-labelledby="sm-pricing-title" id="packages">
          <div className="sm-wrap">
            <motion.div className="sm-pricing-head" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }}>
              <span className="sm-pricing-kicker">Work with me</span>
              <h2 id="sm-pricing-title">Social Media Management Packages</h2>
              <p>Choose the level of support that fits your brand’s goals and the way you want to show up online.</p>
            </motion.div>
            <motion.div className="sm-pricing-grid" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              {pricingPackages.map((pkg) => (
                <motion.article className={`sm-price-card${pkg.recommended ? " recommended" : ""}`} variants={rise} key={pkg.name}>
                  {pkg.recommended && <span className="sm-price-recommended">Recommended</span>}
                  <h3 className="sm-price-name">{pkg.name}</h3>
                  <strong className="sm-price-amount">{pkg.price}</strong>
                  <p className="sm-price-description">{pkg.description}</p>
                  <div className="sm-price-divider" />
                  <ul className="sm-price-list">
                    {pkg.deliverables.map((item) => (
                      <li key={item}><span className="sm-price-check" aria-hidden="true">✓</span><span>{item}</span></li>
                    ))}
                  </ul>
                  <a className="sm-price-cta" href="#contact" onClick={() => setSelectedPackage(`${pkg.name} package — ${pkg.price}`)} aria-label={`${pkg.cta} — ${pkg.name} package at ${pkg.price}`}>
                    {pkg.cta} <ArrowUpRight size={15} />
                  </a>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>
        <section className="sm-section sm-cv-section" aria-labelledby="sm-cv-title">
          <div className="sm-wrap">
            <div className="sm-cv-card">
              <div className="sm-cv-copy">
                <span className="sm-cv-kicker">Professional profile</span>
                <h2 id="sm-cv-title">Social Media Manager CV</h2>
                <p>A focused overview of my social media management experience, content work, platform insights and digital marketing skills.</p>
                <span className="sm-cv-meta">ATS-friendly CV · Print or save as PDF</span>
              </div>
              <a className="sm-cv-download" href="/cv" aria-label="Download Great Emman-Wori's Social Media Manager CV">
                View CV <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <Contact heading="Let's talk." sub="For social media management enquiries and project collaborations, get in touch." selectedPackage={selectedPackage} />
      </main>
      <Footer />
    </div>
  );
}
