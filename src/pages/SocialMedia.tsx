import { motion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, BarChart3, CalendarDays, CheckCircle2,
  Eye, Heart, Instagram, MessageCircle, Repeat2, Search, Send,
  Sparkles, Users, Video,
} from "lucide-react";
import Seo from "../components/Seo";
import SubNav from "../components/SubNav";
import SubHero from "../components/SubHero";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const rise = {
  hidden: { opacity: 0, y: 26, filter: "blur(7px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.78, ease: [0.22, 1, 0.36, 1] } },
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

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: string; copy?: string }) {
  return (
    <motion.div className="sm-heading" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
      <span className="sm-kicker">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  );
}

function EvidenceImage({ src, alt, label }: { src: string; alt: string; label: string }) {
  return (
    <figure className="sm-evidence">
      <div className="sm-evidence-top"><span className="sm-evidence-dot"/><span>{label}</span><span className="sm-evidence-lock">Original account insight</span></div>
      <img src={src} alt={alt} loading="lazy" />
      <figcaption>Screenshot supplied for this portfolio · figures shown as captured</figcaption>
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
        .sm-page{background:#000;color:#fff;min-height:100vh;overflow:hidden;position:relative;isolation:isolate}.sm-page .sh-section{background:#000!important}.sm-page .sh-glow{background:radial-gradient(ellipse,rgba(255,255,255,.055) 0%,transparent 68%)!important}
        .sm-page *{box-sizing:border-box}
        .sm-wrap{width:min(1280px,calc(100% - 48px));margin-inline:auto}
        .sm-section{padding:clamp(68px,9vw,112px) 0;position:relative}
        .sm-section.alt{background:#050505}
        .sm-heading{max-width:720px;margin-bottom:36px}
        .sm-kicker{display:inline-flex;align-items:center;gap:9px;color:var(--accent-text);font:600 11px Arial,sans-serif;letter-spacing:.16em;text-transform:uppercase}
        .sm-kicker:before{content:"";width:20px;height:1px;background:var(--accent)}
        .sm-heading h2{font:400 clamp(30px,4.4vw,48px)/1.08 Geist,Arial,sans-serif;letter-spacing:-.055em;margin:16px 0 12px}
        .sm-heading p{max-width:620px;color:var(--fg-muted);font:15px/1.75 Arial,sans-serif;margin:0}
        .sm-case{display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.05fr);gap:clamp(22px,4vw,54px);align-items:start;perspective:1200px}
        .sm-case.reverse{grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)}
        .sm-case.reverse .sm-evidence{order:2}
        .sm-case-copy{min-width:0}
        .sm-case-head{display:flex;align-items:center;gap:12px;margin-bottom:20px}
        .sm-platform-icon{width:42px;height:42px;border:1px solid var(--border);border-radius:13px;display:grid;place-items:center;color:var(--accent-text);background:var(--card-bg)}
        .sm-platform-name{font:600 18px Geist,Arial,sans-serif;letter-spacing:-.03em}
        .sm-platform-sub{display:block;color:var(--fg-faint);font:11px Arial,sans-serif;margin-top:4px}
        .sm-description{font:14px/1.8 Arial,sans-serif;color:var(--fg-muted);margin:0 0 22px}
        .sm-metrics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:22px 0}
        .sm-metric{padding:17px 18px;border:1px solid rgba(255,255,255,.11);border-radius:15px;background:linear-gradient(145deg,rgba(255,255,255,.075),rgba(255,255,255,.025));min-height:102px;backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 10px 35px rgba(0,0,0,.18);transition:transform .35s cubic-bezier(.2,.8,.2,1),border-color .35s,box-shadow .35s}
        .sm-metric strong{display:block;font:650 clamp(23px,3vw,31px)/1 Geist,Arial,sans-serif;letter-spacing:-.055em;color:var(--fg)}
        .sm-metric span{display:block;margin-top:9px;color:var(--fg-muted);font:12px Arial,sans-serif}
        .sm-metric small{display:block;margin-top:6px;color:var(--accent-text);font:10px Arial,sans-serif}
        .sm-work-list{display:grid;gap:11px;margin:24px 0 0;padding:0;list-style:none}
        .sm-work-list li{display:flex;gap:10px;align-items:flex-start;color:var(--fg-muted);font:13px/1.6 Arial,sans-serif}
        .sm-work-list svg{color:var(--accent-text);flex:none;margin-top:1px}
        .sm-evidence{margin:0;border:1px solid rgba(255,255,255,.13);border-radius:20px;overflow:hidden;background:linear-gradient(145deg,rgba(255,255,255,.075),rgba(255,255,255,.018));box-shadow:0 20px 60px rgba(0,0,0,.42),0 0 32px rgba(168,188,102,.055),inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);transition:transform .45s cubic-bezier(.2,.8,.2,1),border-color .45s,box-shadow .45s;position:relative}
        .sm-evidence-top{height:43px;display:flex;align-items:center;gap:9px;padding:0 13px;border-bottom:1px solid var(--border-soft);font:11px Arial,sans-serif;color:var(--fg-muted)}
        .sm-evidence-dot{width:7px;height:7px;border-radius:50%;background:var(--accent)}
        .sm-evidence-lock{margin-left:auto;color:var(--fg-faint);font-size:10px}
        .sm-evidence img{display:block;width:100%;height:auto;max-height:none;object-fit:contain;object-position:top center;background:#050505;image-rendering:auto;transform:translateZ(0);backface-visibility:hidden}
        .sm-evidence figcaption{padding:10px 13px;color:var(--fg-faint);font:10px/1.5 Arial,sans-serif;border-top:1px solid var(--border-soft)}
        .sm-bars{display:grid;gap:15px;margin-top:26px}
        .sm-bar-row{display:grid;grid-template-columns:72px 1fr 44px;gap:12px;align-items:center;font:12px Arial,sans-serif;color:var(--fg-muted)}
        .sm-bar-track{height:8px;border-radius:99px;background:var(--border);overflow:hidden}
        .sm-bar-fill{height:100%;border-radius:99px;background:linear-gradient(90deg,var(--accent),var(--accent-text));transform-origin:left}
        .sm-account-link{display:inline-flex;align-items:center;gap:8px;margin-top:24px;color:var(--accent-text);font:600 13px Arial,sans-serif;text-decoration:none}
        .sm-account-link:hover{gap:12px}
        .sm-highlight{display:flex;gap:12px;padding:15px;border:1px solid var(--border);border-radius:13px;background:var(--card-bg);margin-top:20px}
        .sm-highlight svg{flex:none;color:var(--accent-text)}
        .sm-highlight p{margin:0;color:var(--fg-muted);font:12px/1.7 Arial,sans-serif}
        .sm-service-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}
        .sm-service{padding:21px;border:1px solid rgba(255,255,255,.1);border-radius:16px;background:linear-gradient(145deg,rgba(255,255,255,.065),rgba(255,255,255,.018));min-height:150px;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:inset 0 1px 0 rgba(255,255,255,.06),0 12px 35px rgba(0,0,0,.22);transition:transform .35s cubic-bezier(.2,.8,.2,1),border-color .35s,box-shadow .35s}
        .sm-service svg{color:var(--accent-text);margin-bottom:18px}
        .sm-service h3{font:600 14px Geist,Arial,sans-serif;margin:0 0 8px}
        .sm-service p{font:12px/1.65 Arial,sans-serif;color:var(--fg-muted);margin:0}
        .sm-process{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;counter-reset:step}
        .sm-step{padding:20px;border:1px solid rgba(255,255,255,.09);border-radius:15px;background:linear-gradient(150deg,rgba(255,255,255,.055),rgba(255,255,255,.012));counter-increment:step;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);transition:transform .35s,border-color .35s,box-shadow .35s}
        .sm-step:before{content:"0" counter(step);color:var(--accent-text);font:600 11px Arial,sans-serif;letter-spacing:.12em}
        .sm-step h3{font:600 14px Geist,Arial,sans-serif;margin:18px 0 8px}
        .sm-step p{font:12px/1.7 Arial,sans-serif;color:var(--fg-muted);margin:0}
        .sm-cta{display:flex;align-items:center;justify-content:space-between;gap:28px;padding:clamp(26px,5vw,52px);border:1px solid rgba(255,255,255,.13);border-radius:20px;background:linear-gradient(145deg,rgba(255,255,255,.075),rgba(255,255,255,.018));box-shadow:0 20px 55px rgba(0,0,0,.35),0 0 35px rgba(168,188,102,.045),inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px)}
        .sm-cta h2{font:400 clamp(27px,4vw,42px)/1.08 Geist,Arial,sans-serif;letter-spacing:-.05em;margin:12px 0;max-width:650px}
        .sm-cta p{color:var(--fg-muted);font:13px/1.7 Arial,sans-serif;max-width:570px;margin:0}
        .sm-cta a{flex:none;display:inline-flex;align-items:center;gap:8px;padding:13px 18px;border-radius:8px;background:var(--accent);color:#fff;text-decoration:none;font:600 13px Arial,sans-serif}
        .sm-metric:hover,.sm-service:hover,.sm-step:hover{transform:translateY(-5px);border-color:rgba(255,255,255,.23);box-shadow:0 18px 42px rgba(0,0,0,.3),0 0 24px rgba(168,188,102,.07),inset 0 1px 0 rgba(255,255,255,.1)}
        .sm-evidence:hover{transform:translateY(-4px);border-color:rgba(255,255,255,.24);box-shadow:0 26px 70px rgba(0,0,0,.5),0 0 42px rgba(168,188,102,.09),inset 0 1px 0 rgba(255,255,255,.1)}
        .sm-evidence img{transition:transform .7s cubic-bezier(.2,.8,.2,1)}
        .sm-evidence:hover img{transform:scale(1.012)}
        .sm-case-copy{animation:sm-copy-in .8s cubic-bezier(.2,.8,.2,1) both}
        @keyframes sm-copy-in{from{opacity:0;transform:translateY(18px);filter:blur(5px)}to{opacity:1;transform:translateY(0);filter:blur(0)}}
        @keyframes sm-soft-glow{0%,100%{opacity:.35}50%{opacity:.75}}
        .sm-cta:before{content:"";position:absolute;inset:-1px;border-radius:inherit;pointer-events:none;background:radial-gradient(ellipse at 15% 0%,rgba(255,255,255,.08),transparent 48%);animation:sm-soft-glow 7s ease-in-out infinite}
        .sm-cta{position:relative;overflow:hidden}
        .sm-cta>div,.sm-cta>a{position:relative;z-index:1}
        @media(max-width:900px){.sm-case,.sm-case.reverse{grid-template-columns:1fr}.sm-case.reverse .sm-evidence{order:0}.sm-service-grid{grid-template-columns:repeat(2,1fr)}.sm-process{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:600px){.sm-wrap{width:calc(100% - 36px)}.sm-section{padding:64px 0}.sm-heading{margin-bottom:25px}.sm-heading h2{font-size:34px}.sm-metrics{gap:8px}.sm-metric{padding:14px;min-height:92px}.sm-metric strong{font-size:25px}.sm-bar-row{grid-template-columns:58px 1fr 36px;gap:8px}.sm-service-grid{grid-template-columns:1fr 1fr;gap:8px}.sm-service{padding:15px;min-height:145px}.sm-process{grid-template-columns:1fr 1fr;gap:8px}.sm-step{padding:15px}.sm-cta{display:block}.sm-cta a{margin-top:22px}.sm-evidence{border-radius:14px}}
        @media(prefers-reduced-motion:reduce){.sm-page *{scroll-behavior:auto!important;transition:none!important;animation:none!important}.sm-case-copy{animation:none!important}}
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
            <SectionTitle eyebrow="Selected platform work" title="The work, with the numbers behind it." copy="A closer look at the account activity and client post performance captured in the original platform dashboards." />

            <motion.article className="sm-case" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              <div className="sm-case-copy">
                <div className="sm-case-head">
                  <span className="sm-platform-icon"><Instagram size={21}/></span>
                  <div><span className="sm-platform-name">Instagram</span><span className="sm-platform-sub">Account performance · 30 days</span></div>
                </div>
                <p className="sm-description">Content performance across posts, stories and reels. The dashboard shows which formats contributed most to account views and where future creative testing can focus.</p>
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
                  <li><CheckCircle2 size={15}/> Content planning and platform-specific publishing</li>
                  <li><CheckCircle2 size={15}/> Post, story and reel performance review</li>
                  <li><CheckCircle2 size={15}/> Visual consistency and audience-focused content direction</li>
                </ul>
              </div>
              <EvidenceImage src="/social-evidence/instagram.webp" alt="Instagram professional dashboard showing 1,177 views, 220 viewers and content performance" label="INSTAGRAM INSIGHTS"/>
            </motion.article>
          </div>
        </section>

        <section className="sm-section alt">
          <div className="sm-wrap">
            <motion.article className="sm-case reverse" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              <div className="sm-case-copy">
                <div className="sm-case-head">
                  <span className="sm-platform-icon"><MessageCircle size={21}/></span>
                  <div><span className="sm-platform-name">Threads</span><span className="sm-platform-sub">Personal brand · @creative_emman</span></div>
                </div>
                <p className="sm-description">A conversational content approach built around useful creative insights, clear positioning and community participation. The 30-day dashboard records the strongest lift toward the end of the reporting period.</p>
                <div className="sm-metrics">
                  <MetricTile value="18.6K" label="Views" note="Nov 11 – Dec 10, 2026"/>
                  <MetricTile value="560" label="Followers" note="Dashboard summary"/>
                  <MetricTile value="312" label="Interactions" note="30-day period"/>
                  <MetricTile value="+2,482.9%" label="Follower growth" note="Compared with prior period"/>
                </div>
                <div className="sm-highlight"><BarChart3 size={18}/><p>The supplied dashboard shows a late-period increase in daily views. The original screenshot is used as evidence rather than recreating an estimated daily chart.</p></div>
                <a className="sm-account-link" href="https://www.threads.net/@creative_emman" target="_blank" rel="noopener noreferrer">View Threads profile <ArrowUpRight size={15}/></a>
              </div>
              <EvidenceImage src="/social-evidence/threads.webp" alt="Threads insights showing 18.6 thousand views, 312 interactions and 560 followers" label="THREADS INSIGHTS"/>
            </motion.article>
          </div>
        </section>

        <section className="sm-section">
          <div className="sm-wrap">
            <motion.article className="sm-case" variants={rise} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }}>
              <div className="sm-case-copy">
                <div className="sm-case-head">
                  <span className="sm-platform-icon"><Send size={21}/></span>
                  <div><span className="sm-platform-name">X · Client account</span><span className="sm-platform-sub">@zaraelisecfc · Featured post analytics</span></div>
                </div>
                <p className="sm-description">A client account case study for a Chelsea-focused football community. The featured post used a simple morning conversation prompt to invite replies and encourage participation from the audience.</p>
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
              <EvidenceImage src="/social-evidence/x-client.webp" alt="X post analytics for Zara Elise CFC showing 17,238 impressions and 491 engagements" label="X POST ANALYTICS"/>
            </motion.article>
          </div>
        </section>

        <section className="sm-section alt">
          <div className="sm-wrap">
            <SectionTitle eyebrow="What I manage" title="From planning to performance." />
            <div className="sm-service-grid">
              {[
                [CalendarDays,"Content strategy","Content pillars, monthly calendars and platform-specific publishing."],
                [Sparkles,"Creative direction","Post concepts, visual consistency, captions and campaign assets."],
                [MessageCircle,"Community management","Replies, audience conversations and brand voice consistency."],
                [BarChart3,"Analytics and reporting","Performance reviews, audience signals and actionable next steps."],
                [Search,"Profile optimisation","Clear positioning, discoverability and profile presentation."],
                [Video,"Short-form content","Reels and short-form concepts designed for attention and retention."],
                [Users,"Audience development","Community-focused content and consistent engagement."],
                [Heart,"Brand communication","A recognisable voice across everyday posts and campaigns."],
              ].map(([Icon,title,copy])=>{
                const ServiceIcon=Icon as React.ElementType;
                return <motion.article className="sm-service" key={String(title)} variants={rise} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}}><ServiceIcon size={20}/><h3>{String(title)}</h3><p>{String(copy)}</p></motion.article>;
              })}
            </div>
          </div>
        </section>

        <section className="sm-section">
          <div className="sm-wrap">
            <SectionTitle eyebrow="Workflow" title="A clear process. Consistent execution." />
            <div className="sm-process">
              {[
                ["Audit","Understand the brand, audience, goals and current platform performance."],
                ["Plan","Build content direction, calendars, campaign ideas and publishing schedules."],
                ["Manage","Publish, maintain brand voice and support audience conversations."],
                ["Review","Measure performance, identify patterns and refine the next cycle."],
              ].map(([title,copy])=><motion.article className="sm-step" key={title} variants={rise} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}}><h3>{title}</h3><p>{copy}</p></motion.article>)}
            </div>
          </div>
        </section>

        <section className="sm-wrap" style={{paddingBottom:72}}>
          <div className="sm-cta">
            <div><span className="sm-kicker">Have a brand to grow?</span><h2>Let's make your social presence work harder.</h2><p>Bring the brief, the goals and the audience. I'll help shape the content and the system behind it.</p></div>
            <a href="#contact">Start a conversation <ArrowRight size={16}/></a>
          </div>
        </section>

        <Contact heading="Let's Build." sub="Clients, collaborators and creative partners, reach out." />
      </main>
      <Footer />
    </div>
  );
}
