import { motion } from "framer-motion";
import {
  ArrowUpRight, BarChart3, CheckCircle2, Instagram, MessageCircle, Send,
} from "lucide-react";
import Seo from "../components/Seo";
import SubNav from "../components/SubNav";
import SubHero from "../components/SubHero";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const rise = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

const platformMetrics = [
  { value: "1,177", label: "Views", note: "+279.7% vs Nov 10" },
  { value: "220", label: "Viewers", note: "30-day dashboard" },
  { value: "790", label: "Post views", note: "67% of recorded views" },
  { value: "296", label: "Story views", note: "25% of recorded views" },
  { value: "91", label: "Reel views", note: "8% of recorded views" },
];

const contentMix = [
  { label: "Posts", value: 790, share: 67 },
  { label: "Stories", value: 296, share: 25 },
  { label: "Reels", value: 91, share: 8 },
];


function EvidenceImage({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <figure className="sm-evidence">
      <div className="sm-evidence-top"><span className="sm-evidence-dot"/><span>{label}</span><span className="sm-evidence-lock">Account dashboard</span></div>
      <img src={src} alt={alt} loading="lazy" />
      <motion.div className="sm-evidence-glow" aria-hidden="true" initial={{ y: "-110%" }} whileInView={{ y: "310%" }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1], delay: 0.12 }} />
      <figcaption>Figures shown as captured in the platform dashboard</figcaption>
    </figure>
  );
}

function MetricTile({ value, label, note }: { value: string; label: string; note?: string }) {
  return (
    <motion.div className="sm-metric" variants={rise}>
      <strong>{value}</strong>
      <span>{label}</span>
      {note && <small>{note}</small>}
    </motion.div>
  );
}

export default function SocialMedia() {
  const xEngagementRate = ((491 / 17238) * 100).toFixed(1);

  return (
    <div className="sm-page">
      <Seo custom={{ path: "/social-media", title: "Social Media Management Portfolio | Great Emman-Wori", description: "Social media management work, platform insights and client results by Great Emman-Wori.", ogType: "website" }} />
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
        .sm-case.reverse .sm-evidence{order:2}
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
        .sm-evidence{position:relative;isolation:isolate;margin:0;border:1px solid rgba(255,255,255,.15);border-radius:21px;overflow:hidden;background:linear-gradient(145deg,rgba(255,255,255,.095),rgba(255,255,255,.018));box-shadow:inset 0 1px 0 rgba(255,255,255,.17),0 28px 70px rgba(0,0,0,.62),0 0 34px rgba(255,255,255,.035);backdrop-filter:blur(26px) saturate(140%);-webkit-backdrop-filter:blur(26px) saturate(140%);transition:transform .5s cubic-bezier(.2,.8,.2,1),border-color .5s,box-shadow .5s}
        .sm-evidence:after{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;background:linear-gradient(128deg,rgba(255,255,255,.09),transparent 24%,transparent 72%,rgba(255,255,255,.035));mix-blend-mode:screen}
        .sm-evidence-glow{position:absolute;left:-12%;right:-12%;top:0;height:38%;z-index:3;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(255,255,255,.16) 42%,rgba(255,255,255,.07) 68%,transparent);filter:blur(15px);opacity:.8;mix-blend-mode:screen}
        .sm-evidence:hover{transform:translateY(-5px);border-color:rgba(255,255,255,.27);box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 34px 82px rgba(0,0,0,.72),0 0 40px rgba(255,255,255,.055)}
        .sm-evidence-top{height:43px;display:flex;align-items:center;gap:9px;padding:0 13px;border-bottom:1px solid rgba(255,255,255,.1);font:11px Arial,sans-serif;color:rgba(255,255,255,.75)}
        .sm-evidence-dot{width:7px;height:7px;border-radius:50%;background:var(--accent)}
        .sm-evidence-lock{margin-left:auto;color:var(--fg-faint);font-size:10px}
        .sm-evidence img{display:block;width:100%;height:auto;max-height:none;object-fit:contain;object-position:top center;background:#050505;image-rendering:auto;transform:translateZ(0);backface-visibility:hidden}
        .sm-evidence figcaption{padding:10px 13px;color:rgba(255,255,255,.58);font:10px/1.5 Arial,sans-serif;border-top:1px solid rgba(255,255,255,.09)}
        .sm-bars{display:grid;gap:15px;margin-top:26px}
        .sm-bar-row{display:grid;grid-template-columns:72px 1fr 44px;gap:12px;align-items:center;font:12px Arial,sans-serif;color:var(--fg-muted)}
        .sm-bar-track{height:8px;border-radius:99px;background:var(--border);overflow:hidden}
        .sm-bar-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,var(--accent),var(--accent-text));transform-origin:left}
        .sm-account-link{display:inline-flex;align-items:center;gap:8px;margin-top:24px;color:var(--accent-text);font:600 13px Arial,sans-serif;text-decoration:none}
        .sm-account-link:hover{gap:12px}
        .sm-highlight{position:relative;overflow:hidden;display:flex;gap:12px;padding:17px;border:1px solid rgba(255,255,255,.13);border-radius:16px;background:linear-gradient(145deg,rgba(255,255,255,.09),rgba(255,255,255,.02));margin-top:20px;backdrop-filter:blur(24px) saturate(140%);-webkit-backdrop-filter:blur(24px) saturate(140%);box-shadow:inset 0 1px 0 rgba(255,255,255,.13),0 18px 40px rgba(0,0,0,.42)}
        .sm-highlight svg{flex:none;color:var(--accent-text)}
        .sm-highlight p{margin:0;color:var(--fg-muted);font:12px/1.7 Arial,sans-serif}
        @media(max-width:900px){.sm-case,.sm-case.reverse{grid-template-columns:1fr}.sm-case.reverse .sm-evidence{order:0}}
        @media(max-width:600px){.sm-wrap{width:calc(100% - 36px)}.sm-section{padding:64px 0}.sm-heading{margin-bottom:25px}.sm-heading h2{font-size:34px}.sm-metrics{gap:8px}.sm-metric{padding:14px;min-height:92px}.sm-metric strong{font-size:25px}.sm-bar-row{grid-template-columns:58px 1fr 36px;gap:8px}.sm-evidence{border-radius:16px}}
        @media(prefers-reduced-motion:reduce){.sm-page *{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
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

        <section className="sm-section" id="sm-work">
          <div className="sm-wrap">
            <motion.article className="sm-case" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              <div className="sm-case-copy">
                <div className="sm-case-head">
                  <span className="sm-platform-icon"><Instagram size={21}/></span>
                  <div><span className="sm-platform-name">Instagram</span><span className="sm-platform-sub">30-day account performance</span></div>
                </div>
                <p className="sm-description">The account recorded 1,177 views in 30 days. Posts brought in 790 views, stories added 296 and reels contributed 91.</p>
                <div className="sm-metrics">
                  {platformMetrics.map(m=><MetricTile key={m.label} value={m.value} label={m.label} note={m.note}/>)}
                </div>
                <div className="sm-bars">
                  {contentMix.map(item=>(
                    <div className="sm-bar-row" key={item.label}>
                      <span>{item.label}</span>
                      <div className="sm-bar-track"><motion.div className="sm-bar-fill" initial={{width:0}} whileInView={{width:item.share+"%"}} viewport={{once:true}} transition={{duration:1.05,ease:"easeOut"}} style={{height:"100%"}}/></div>
                      <span>{item.share}%</span>
                    </div>
                  ))}
                </div>
                <ul className="sm-work-list">
                  <li><CheckCircle2 size={15}/> Posts accounted for 67% of the recorded views.</li>
                  <li><CheckCircle2 size={15}/> Stories contributed 25% of the views.</li>
                  <li><CheckCircle2 size={15}/> Reels contributed the remaining 8%.</li>
                </ul>
              </div>
              <EvidenceImage src="/social-evidence/instagram.webp" alt="Instagram professional dashboard showing 1,177 views, 220 viewers and content performance" label="INSTAGRAM"/>
            </motion.article>
          </div>
        </section>

        <section className="sm-section alt">
          <div className="sm-wrap">
            <motion.article className="sm-case reverse" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              <div className="sm-case-copy">
                <div className="sm-case-head">
                  <span className="sm-platform-icon"><MessageCircle size={21}/></span>
                  <div><span className="sm-platform-name">Threads</span><span className="sm-platform-sub">@creative_emman</span></div>
                </div>
                <p className="sm-description">The account reached 18.6K views in 30 days, with 312 interactions and 560 followers shown in the dashboard. Daily views climbed noticeably toward the end of the period.</p>
                <div className="sm-metrics">
                  <MetricTile value="18.6K" label="Views" note="Nov 11 to Dec 10, 2026"/>
                  <MetricTile value="560" label="Followers" note="Dashboard summary"/>
                  <MetricTile value="312" label="Interactions" note="30-day period"/>
                  <MetricTile value="+2,482.9%" label="Follower growth" note="Compared with prior period"/>
                </div>
                <div className="sm-highlight"><BarChart3 size={18}/><p>Views rose sharply during the final part of the reporting period, according to the account dashboard.</p></div>
                <a className="sm-account-link" href="https://www.threads.net/@creative_emman" target="_blank" rel="noopener noreferrer">View Threads profile <ArrowUpRight size={15}/></a>
              </div>
              <EvidenceImage src="/social-evidence/threads.webp" alt="Threads insights showing 18.6 thousand views, 312 interactions and 560 followers" label="THREADS"/>
            </motion.article>
          </div>
        </section>

        <section className="sm-section">
          <div className="sm-wrap">
            <motion.article className="sm-case" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              <div className="sm-case-copy">
                <div className="sm-case-head">
                  <span className="sm-platform-icon"><Send size={21}/></span>
                  <div><span className="sm-platform-name">X client account</span><span className="sm-platform-sub">@zaraelisecfc · Featured post</span></div>
                </div>
                <p className="sm-description">For Zara Elise's Chelsea community, this post opened with a simple morning question. It generated 17,238 impressions and 491 engagements, including 54 replies and 39 reposts.</p>
                <div className="sm-metrics">
                  <MetricTile value="17,238" label="Impressions" note="Featured client post"/>
                  <MetricTile value="491" label="Engagements" note={xEngagementRate+"% engagement / impressions"}/>
                  <MetricTile value="54" label="Replies" note="Conversation activity"/>
                  <MetricTile value="39" label="Reposts" note="Audience sharing"/>
                  <MetricTile value="116" label="Likes" note="Post reactions"/>
                  <MetricTile value="33" label="Profile visits" note="From the featured post"/>
                </div>
                <div className="sm-bars">
                  {[
                    {label:"Likes",value:116},
                    {label:"Replies",value:54},
                    {label:"Reposts",value:39},
                  ].map(item=>(
                    <div className="sm-bar-row" key={item.label}>
                      <span>{item.label}</span>
                      <div className="sm-bar-track"><motion.div className="sm-bar-fill" initial={{width:0}} whileInView={{width:(item.value/116*100)+"%"}} viewport={{once:true}} transition={{duration:.9,ease:"easeOut"}} style={{height:"100%"}}/></div>
                      <span>{item.value}</span>
                    </div>
                  ))}
                </div>
                <a className="sm-account-link" href="https://x.com/zaraelisecfc" target="_blank" rel="noopener noreferrer">View client X account <ArrowUpRight size={15}/></a>
              </div>
              <EvidenceImage src="/social-evidence/x-client.webp" alt="X post analytics for Zara Elise CFC showing 17,238 impressions and 491 engagements" label="X"/>
            </motion.article>
          </div>
        </section>

        <Contact heading="Let's talk." sub="For social media management enquiries and project collaborations, get in touch." />
      </main>
      <Footer />
    </div>
  );
}
