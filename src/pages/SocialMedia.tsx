import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, CalendarDays,
  CheckCircle2, Instagram, MessageCircle, MousePointer2, Repeat2,
  Send, Sparkles, TrendingUp, Users, Eye, Heart, Play, Search,
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import Seo from "../components/Seo";

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

const threadsTrend = [
  { day: "Nov 11", views: 180 }, { day: "Nov 14", views: 220 },
  { day: "Nov 17", views: 160 }, { day: "Nov 20", views: 260 },
  { day: "Nov 23", views: 190 }, { day: "Nov 26", views: 240 },
  { day: "Nov 29", views: 210 }, { day: "Dec 2", views: 920 },
  { day: "Dec 4", views: 1850 }, { day: "Dec 6", views: 2650 },
  { day: "Dec 8", views: 4100 }, { day: "Dec 10", views: 3650 },
];

const instagramMix = [
  { label: "Posts", value: 790, percent: 67, color: "#a8bc66" },
  { label: "Stories", value: 296, percent: 25, color: "#788b3d" },
  { label: "Reels", value: 91, percent: 8, color: "#d5e3a2" },
];

const Metric = ({ value, label, note, icon: Icon }: {
  value: string; label: string; note?: string; icon: React.ElementType;
}) => (
  <div className="sm-metric glass">
    <div className="sm-metric-icon"><Icon size={17} /></div>
    <strong>{value}</strong>
    <span>{label}</span>
    {note && <small>{note}</small>}
  </div>
);

const SectionHeading = ({ eyebrow, title, copy }: { eyebrow: string; title: string; copy: string }) => (
  <motion.div className="sm-section-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
    <span className="sm-eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    <p>{copy}</p>
  </motion.div>
);

export default function SocialMedia() {
  const engagementRate = useMemo(() => ((491 / 17238) * 100).toFixed(1), []);

  return (
    <div className="sm-page">
      <Seo custom={{ path: "/social-media", title: "Social Media Management Portfolio | Great Emman-Wori", description: "Social media strategy, content planning, community management and platform analytics by Great Emman-Wori. Explore Instagram, Threads and X performance.", ogType: "website" }} />
      <style>{`
        .sm-page{--sm-olive:#a8bc66;--sm-olive-2:#5f6b1f;--sm-muted:rgba(255,255,255,.58);background:#050605;color:#f6f7f2;min-height:100vh;overflow:hidden;font-family:Geist,Arial,sans-serif}
        .sm-page *{box-sizing:border-box}
        .sm-wrap{width:min(1160px,calc(100% - 48px));margin:0 auto}
        .sm-topbar{height:76px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid rgba(255,255,255,.08)}
        .sm-brand{font-weight:700;letter-spacing:-.04em;color:#fff;text-decoration:none}.sm-brand span{color:var(--sm-olive)}
        .sm-back{color:rgba(255,255,255,.66);text-decoration:none;font-size:13px;display:flex;gap:8px;align-items:center}
        .sm-hero{position:relative;padding:108px 0 92px}
        .sm-hero:before{content:"";position:absolute;width:620px;height:620px;right:-190px;top:-180px;background:radial-gradient(circle,rgba(95,107,31,.23),transparent 68%);pointer-events:none}
        .sm-hero-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:64px;align-items:center;position:relative}
        .sm-eyebrow{display:inline-flex;align-items:center;gap:9px;color:var(--sm-olive);font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase}
        .sm-eyebrow:before{content:"";width:22px;height:1px;background:var(--sm-olive)}
        .sm-hero h1{font-size:clamp(48px,7vw,82px);line-height:.99;letter-spacing:-.075em;margin:24px 0 22px;max-width:720px}
        .sm-hero h1 em{font-style:normal;color:var(--sm-olive)}
        .sm-lead{max-width:560px;color:var(--sm-muted);font-size:17px;line-height:1.8}
        .sm-actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:32px}
        .sm-btn{display:inline-flex;align-items:center;gap:10px;padding:13px 18px;border-radius:10px;text-decoration:none;font-size:13px;font-weight:650;transition:transform .25s,border-color .25s,background .25s}
        .sm-btn:hover{transform:translateY(-3px)}
        .sm-btn-primary{background:var(--sm-olive-2);border:1px solid var(--sm-olive-2);color:white}
        .sm-btn-ghost{border:1px solid rgba(255,255,255,.16);color:white;background:rgba(255,255,255,.03)}
        .sm-hero-visual{position:relative;min-height:420px;display:grid;place-items:center}
        .sm-orbit{position:absolute;width:370px;height:370px;border:1px solid rgba(168,188,102,.18);border-radius:50%;animation:sm-rotate 36s linear infinite}
        .sm-orbit:before,.sm-orbit:after{content:"";position:absolute;width:9px;height:9px;border-radius:50%;background:var(--sm-olive);box-shadow:0 0 24px rgba(168,188,102,.7)}
        .sm-orbit:before{top:44px;left:65px}.sm-orbit:after{bottom:50px;right:38px}
        @keyframes sm-rotate{to{transform:rotate(360deg)}}
        .sm-visual-card{width:min(100%,370px);padding:24px;border-radius:24px;background:linear-gradient(145deg,rgba(255,255,255,.1),rgba(255,255,255,.025));border:1px solid rgba(255,255,255,.16);backdrop-filter:blur(20px);box-shadow:0 28px 90px rgba(0,0,0,.45),inset 0 1px rgba(255,255,255,.13);position:relative;z-index:1}
        .sm-visual-head{display:flex;justify-content:space-between;align-items:center;color:var(--sm-muted);font-size:11px}
        .sm-live{color:#c5dc82;display:flex;align-items:center;gap:7px}.sm-live:before{content:"";width:6px;height:6px;background:#a8bc66;border-radius:50%;box-shadow:0 0 12px #a8bc66}
        .sm-visual-number{font-size:60px;letter-spacing:-.07em;font-weight:750;margin:26px 0 2px}
        .sm-visual-caption{font-size:12px;color:var(--sm-muted)}
        .sm-mini-chart{height:116px;margin-top:22px;display:flex;align-items:end;gap:8px}
        .sm-mini-chart i{flex:1;border-radius:5px 5px 1px 1px;background:linear-gradient(180deg,#c5dc82,rgba(95,107,31,.22));min-height:8px;animation:sm-rise .9s both;transform-origin:bottom}
        @keyframes sm-rise{from{transform:scaleY(.08);opacity:.3}to{transform:scaleY(1);opacity:1}}
        .sm-floating{position:absolute;z-index:2;padding:12px 15px;border-radius:14px;background:rgba(21,24,17,.82);border:1px solid rgba(168,188,102,.25);backdrop-filter:blur(14px);box-shadow:0 14px 40px rgba(0,0,0,.3);font-size:12px;color:var(--sm-muted)}
        .sm-floating strong{display:block;color:#fff;font-size:20px;letter-spacing:-.04em}
        .sm-float-one{top:48px;right:-10px}.sm-float-two{bottom:42px;left:-12px}
        .sm-strip{border-top:1px solid rgba(255,255,255,.08);border-bottom:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.018)}
        .sm-strip-inner{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;padding:25px 0}
        .sm-strip-item{display:flex;gap:12px;align-items:center;color:var(--sm-muted);font-size:12px}
        .sm-strip-item svg{color:var(--sm-olive)}
        .sm-section{padding:100px 0}
        .sm-section-heading{max-width:680px;margin-bottom:42px}
        .sm-section-heading h2{font-size:clamp(34px,5vw,54px);line-height:1.04;letter-spacing:-.06em;margin:18px 0}
        .sm-section-heading p{color:var(--sm-muted);line-height:1.8;font-size:15px}
        .sm-metric-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
        .sm-metric{padding:22px;border-radius:18px;min-height:168px;background:linear-gradient(145deg,rgba(255,255,255,.065),rgba(255,255,255,.018));border:1px solid rgba(255,255,255,.09);backdrop-filter:blur(16px);transition:transform .25s,border-color .25s}
        .sm-metric:hover{transform:translateY(-5px);border-color:rgba(168,188,102,.38)}
        .sm-metric-icon{width:34px;height:34px;display:grid;place-items:center;border-radius:10px;background:rgba(168,188,102,.11);color:var(--sm-olive);margin-bottom:18px}
        .sm-metric strong{display:block;font-size:32px;letter-spacing:-.06em;line-height:1.1}
        .sm-metric span{display:block;color:var(--sm-muted);font-size:12px;margin-top:7px}
        .sm-metric small{display:block;color:var(--sm-olive);font-size:10px;margin-top:9px}
        .sm-platform-grid{display:grid;grid-template-columns:1fr 1fr;gap:18px}
        .sm-panel{padding:28px;border:1px solid rgba(255,255,255,.09);border-radius:22px;background:linear-gradient(145deg,rgba(255,255,255,.055),rgba(255,255,255,.018));backdrop-filter:blur(16px)}
        .sm-panel-head{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:25px}
        .sm-platform{display:flex;align-items:center;gap:11px;font-size:16px;font-weight:700}
        .sm-platform-icon{width:38px;height:38px;display:grid;place-items:center;border-radius:12px;background:rgba(168,188,102,.12);color:var(--sm-olive)}
        .sm-period{font-size:10px;color:var(--sm-muted);border:1px solid rgba(255,255,255,.12);padding:7px 10px;border-radius:999px}
        .sm-chart-wrap{height:230px;width:100%}
        .sm-platform-total{font-size:42px;letter-spacing:-.06em;font-weight:750}
        .sm-platform-total small{font-size:12px;color:var(--sm-muted);font-weight:500;letter-spacing:0}
        .sm-chart-note{font-size:11px;color:var(--sm-muted);margin-top:8px}
        .sm-breakdown{display:grid;gap:16px;margin-top:24px}
        .sm-break-row{display:grid;grid-template-columns:70px 1fr 45px;gap:12px;align-items:center;font-size:12px;color:var(--sm-muted)}
        .sm-track{height:7px;background:rgba(255,255,255,.08);border-radius:99px;overflow:hidden}
        .sm-track i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#5f6b1f,#c5dc82)}
        .sm-x-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:22px}
        .sm-x-stat{padding:15px;border-radius:13px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.06)}
        .sm-x-stat strong{display:block;font-size:24px;letter-spacing:-.05em}
        .sm-x-stat span{color:var(--sm-muted);font-size:10px}
        .sm-insight{display:flex;gap:14px;padding:18px;border-radius:15px;background:rgba(168,188,102,.07);border:1px solid rgba(168,188,102,.18);margin-top:18px}
        .sm-insight svg{color:var(--sm-olive);flex-shrink:0;margin-top:2px}
        .sm-insight strong{display:block;font-size:13px;margin-bottom:5px}
        .sm-insight p{font-size:12px;line-height:1.7;color:var(--sm-muted)}
        .sm-content-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:34px;align-items:center}
        .sm-content-card{padding:28px;border-radius:22px;background:#10120d;border:1px solid rgba(168,188,102,.17)}
        .sm-content-card h3{font-size:20px;letter-spacing:-.04em;margin-bottom:8px}
        .sm-content-card>p{font-size:12px;color:var(--sm-muted);margin-bottom:24px}
        .sm-content-type{display:flex;justify-content:space-between;gap:12px;font-size:12px;margin:16px 0 8px;color:#e8eadf}
        .sm-content-type span:last-child{color:var(--sm-muted)}
        .sm-content-bar{height:8px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}
        .sm-content-bar i{display:block;height:100%;background:linear-gradient(90deg,#5f6b1f,#c5dc82);border-radius:99px}
        .sm-service-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
        .sm-service{padding:24px;border:1px solid rgba(255,255,255,.09);border-radius:18px;background:rgba(255,255,255,.025)}
        .sm-service svg{color:var(--sm-olive);margin-bottom:20px}
        .sm-service h3{font-size:16px;margin-bottom:9px;letter-spacing:-.03em}
        .sm-service p{font-size:12px;color:var(--sm-muted);line-height:1.75}
        .sm-process{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;counter-reset:steps}
        .sm-step{padding:22px;border-top:1px solid rgba(168,188,102,.5);background:linear-gradient(180deg,rgba(168,188,102,.07),transparent);counter-increment:steps}
        .sm-step:before{content:"0" counter(steps);font-size:11px;color:var(--sm-olive);letter-spacing:.12em}
        .sm-step h3{font-size:15px;margin:20px 0 9px}
        .sm-step p{font-size:12px;color:var(--sm-muted);line-height:1.7}
        .sm-cta{padding:58px;border-radius:26px;background:radial-gradient(ellipse at 85% 10%,rgba(168,188,102,.2),transparent 50%),linear-gradient(135deg,#171b11,#0b0d09);border:1px solid rgba(168,188,102,.2);display:flex;align-items:center;justify-content:space-between;gap:32px}
        .sm-cta h2{font-size:clamp(30px,4vw,48px);letter-spacing:-.06em;max-width:600px;line-height:1.05;margin:14px 0}
        .sm-cta p{font-size:13px;color:var(--sm-muted);max-width:500px;line-height:1.7}
        .sm-footer{padding:32px 0 48px;color:rgba(255,255,255,.38);font-size:11px;display:flex;justify-content:space-between;gap:16px;border-top:1px solid rgba(255,255,255,.08);margin-top:80px}
        .sm-page a:focus-visible{outline:2px solid var(--sm-olive);outline-offset:4px}
        @media(max-width:900px){.sm-hero-grid,.sm-content-grid{grid-template-columns:1fr;gap:30px}.sm-hero-visual{min-height:370px}.sm-metric-grid{grid-template-columns:repeat(2,1fr)}.sm-strip-inner{grid-template-columns:repeat(2,1fr)}.sm-process{grid-template-columns:repeat(2,1fr)}}
        @media(max-width:640px){.sm-wrap{width:min(100% - 36px,1160px)}.sm-hero{padding:76px 0 64px}.sm-hero h1{font-size:clamp(43px,13vw,62px)}.sm-lead{font-size:15px}.sm-hero-visual{min-height:340px}.sm-orbit{width:290px;height:290px}.sm-visual-card{max-width:310px;padding:20px}.sm-visual-number{font-size:52px}.sm-float-one{right:0;top:20px}.sm-float-two{left:0;bottom:20px}.sm-section{padding:72px 0}.sm-section-heading{margin-bottom:28px}.sm-section-heading h2{font-size:38px}.sm-metric-grid{gap:9px}.sm-metric{padding:16px;min-height:150px}.sm-metric strong{font-size:27px}.sm-platform-grid,.sm-service-grid{grid-template-columns:1fr}.sm-panel{padding:19px}.sm-x-stats{gap:7px}.sm-x-stat{padding:12px 9px}.sm-x-stat strong{font-size:21px}.sm-process{grid-template-columns:1fr 1fr}.sm-cta{padding:30px 23px;display:block}.sm-cta .sm-btn{margin-top:22px}.sm-footer{flex-direction:column}.sm-strip-inner{gap:16px}.sm-strip-item{font-size:11px}}
        @media(prefers-reduced-motion:reduce){.sm-orbit{animation:none}.sm-btn,.sm-metric{transition:none}}
      `}</style>

      <header className="sm-wrap sm-topbar">
        <a className="sm-brand" href="/">GREAT <span>EMMAN-WORI</span></a>
        <a className="sm-back" href="/">← Back to portfolio</a>
      </header>

      <main>
        <section className="sm-hero">
          <div className="sm-wrap sm-hero-grid">
            <motion.div initial="hidden" animate="visible" variants={fadeUp}>
              <span className="sm-eyebrow">Social media management</span>
              <h1>Attention is good.<br/><em>Growth is better.</em></h1>
              <p className="sm-lead">I help brands show up with intention, build an active community, and turn consistent content into measurable digital momentum.</p>
              <div className="sm-actions">
                <a className="sm-btn sm-btn-primary" href="/#contact">Let's grow your brand <ArrowUpRight size={16}/></a>
                <a className="sm-btn sm-btn-ghost" href="#results">Explore the results <ArrowDownRight size={16}/></a>
              </div>
            </motion.div>
            <motion.div className="sm-hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.15}}>
              <div className="sm-orbit"/>
              <div className="sm-visual-card">
                <div className="sm-visual-head"><span>PERFORMANCE SNAPSHOT</span><span className="sm-live">LIVE RESULTS</span></div>
                <div className="sm-visual-number">18.6K</div>
                <div className="sm-visual-caption">Threads views · 30-day reporting period</div>
                <div className="sm-mini-chart">{[20,24,17,25,20,23,21,42,57,75,100,88].map((h,i)=><i key={i} style={{height:`${h}%`,animationDelay:`${i*55}ms`}}/>)}</div>
                <div className="sm-visual-head"><span>COMMUNITY ACTIVITY</span><span>+2,482.9% followers</span></div>
              </div>
              <div className="sm-floating sm-float-one"><strong>491</strong>Post engagements</div>
              <div className="sm-floating sm-float-two"><strong>3 platforms</strong>Content with purpose</div>
            </motion.div>
          </div>
        </section>

        <div className="sm-strip"><div className="sm-wrap sm-strip-inner">
          <div className="sm-strip-item"><Instagram size={17}/> Instagram strategy</div>
          <div className="sm-strip-item"><MessageCircle size={17}/> Threads growth</div>
          <div className="sm-strip-item"><Send size={17}/> X community</div>
          <div className="sm-strip-item"><BarChart3 size={17}/> Performance reporting</div>
        </div></div>

        <section className="sm-section" id="results">
          <div className="sm-wrap">
            <SectionHeading eyebrow="Proof in the numbers" title="Real activity. Clear signals." copy="A look at the platform insights shared for this portfolio. Each result stays tied to its original platform and reporting window."/>
            <motion.div className="sm-metric-grid" variants={{visible:{transition:{staggerChildren:.08}}}} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}}>
              {[
                ["18.6K","Threads views","30-day period",Eye],
                ["560","Threads followers","Profile audience",Users],
                ["312","Threads interactions","30-day period",Heart],
                ["17,238","X impressions","Featured post",TrendingUp],
              ].map(([value,label,note,Icon])=><motion.div key={String(label)} variants={fadeUp}><Metric value={String(value)} label={String(label)} note={String(note)} icon={Icon as React.ElementType}/></motion.div>)}
            </motion.div>
          </div>
        </section>

        <section className="sm-section" style={{paddingTop:10}}>
          <div className="sm-wrap">
            <SectionHeading eyebrow="Platform breakdown" title="Different platforms. Different signals." copy="Reach, audience activity and content performance need to be read in context. These dashboards show where attention came from and how people responded."/>
            <div className="sm-platform-grid">
              <motion.article className="sm-panel" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}}>
                <div className="sm-panel-head"><div className="sm-platform"><span className="sm-platform-icon"><MessageCircle size={19}/></span> Threads</div><span className="sm-period">NOV 11 – DEC 10 · 2026</span></div>
                <div className="sm-platform-total">18.6K <small>total views</small></div>
                <div className="sm-chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={threadsTrend} margin={{top:14,right:4,left:-22,bottom:0}}><defs><linearGradient id="threadsFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#a8bc66" stopOpacity={.35}/><stop offset="100%" stopColor="#a8bc66" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false}/><XAxis dataKey="day" tick={{fill:"rgba(255,255,255,.4)",fontSize:10}} axisLine={false} tickLine={false} interval={3}/><YAxis tick={{fill:"rgba(255,255,255,.35)",fontSize:10}} axisLine={false} tickLine={false}/><Tooltip contentStyle={{background:"#151810",border:"1px solid rgba(168,188,102,.25)",borderRadius:10,color:"#fff"}}/><Area type="monotone" dataKey="views" stroke="#b7cc79" strokeWidth={2.5} fill="url(#threadsFill)" /></AreaChart></ResponsiveContainer></div>
                <div className="sm-x-stats">
                  <div className="sm-x-stat"><strong>560</strong><span>Followers</span></div><div className="sm-x-stat"><strong>312</strong><span>Interactions</span></div><div className="sm-x-stat"><strong>18.6K</strong><span>Views</span></div>
                </div>
                <div className="sm-insight"><TrendingUp size={17}/><div><strong>Audience growth signal</strong><p>The dashboard reports a 2,482.9% increase in followers versus the comparison period shown in the screenshot.</p></div></div>
                <a className="sm-btn sm-btn-ghost" style={{marginTop:20}} href="https://www.threads.net/@creative_emman" target="_blank" rel="noreferrer">View Threads profile <ArrowUpRight size={15}/></a>
              </motion.article>

              <motion.article className="sm-panel" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}}>
                <div className="sm-panel-head"><div className="sm-platform"><span className="sm-platform-icon"><Send size={18}/></span> X · Featured post</div><span className="sm-period">POST ANALYTICS</span></div>
                <div className="sm-platform-total">17,238 <small>impressions</small></div>
                <div className="sm-x-stats">
                  <div className="sm-x-stat"><strong>491</strong><span>Engagements</span></div><div className="sm-x-stat"><strong>{engagementRate}%</strong><span>Engagement / impressions</span></div><div className="sm-x-stat"><strong>33</strong><span>Profile visits</span></div>
                  <div className="sm-x-stat"><strong>116</strong><span>Likes</span></div><div className="sm-x-stat"><strong>39</strong><span>Reposts</span></div><div className="sm-x-stat"><strong>54</strong><span>Replies</span></div>
                </div>
                <div className="sm-insight"><MessageCircle size={17}/><div><strong>Conversation-led reach</strong><p>The featured post generated 54 replies and 39 reposts, alongside 116 likes and 33 profile visits.</p></div></div>
                <a className="sm-btn sm-btn-ghost" style={{marginTop:20}} href="https://x.com/zaraelisecfc" target="_blank" rel="noreferrer">View featured X account <ArrowUpRight size={15}/></a>
              </motion.article>

              <motion.article className="sm-panel" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}} style={{gridColumn:"1 / -1"}}>
                <div className="sm-panel-head"><div className="sm-platform"><span className="sm-platform-icon"><Instagram size={19}/></span> Instagram</div><span className="sm-period">30-DAY DASHBOARD</span></div>
                <div className="sm-content-grid">
                  <div><div className="sm-platform-total">1,177 <small>views</small></div><p className="sm-chart-note">220 viewers · +279.7% views compared with Nov 10</p><div className="sm-breakdown">{instagramMix.map(item=><div key={item.label}><div className="sm-break-row"><span>{item.label}</span><div className="sm-track"><i style={{width:`${item.percent}%`}}/></div><span>{item.value}</span></div></div>)}</div></div>
                  <div className="sm-content-card"><h3>Content distribution</h3><p>Views by content type, based on the Instagram dashboard provided.</p>{instagramMix.map(item=><div key={item.label}><div className="sm-content-type"><span>{item.label}</span><span>{item.value} views</span></div><div className="sm-content-bar"><i style={{width:`${item.percent}%`}}/></div></div>)}<div className="sm-insight"><Eye size={17}/><div><strong>Discovery opportunity</strong><p>Posts accounted for the largest share of recorded views. Reels offer room to test more discovery-focused short-form content.</p></div></div></div>
                </div>
              </motion.article>
            </div>
          </div>
        </section>

        <section className="sm-section">
          <div className="sm-wrap">
            <SectionHeading eyebrow="What I bring to the table" title="Strategy first. Consistency always." copy="A social presence should feel intentional across every touchpoint. The work connects planning, creative execution, community and measurement."/>
            <div className="sm-service-grid">
              {[
                [CalendarDays,"Content planning","Monthly content direction, calendars, campaign themes and platform-specific publishing."],
                [Sparkles,"Creative direction","Post concepts, visual consistency, captions and creative assets that feel like the brand."],
                [MessageCircle,"Community management","Thoughtful replies, audience conversations and consistent brand presence."],
                [BarChart3,"Analytics and reporting","Performance reviews, audience signals and practical next steps based on real metrics."],
                [Search,"Social optimisation","Profile positioning, discoverability, keywords, hashtags and content refinement."],
                [Play,"Short-form content","Reels and short-form ideas built to earn attention and encourage meaningful action."],
              ].map(([Icon,title,copy])=>{ const ServiceIcon = Icon as React.ElementType; return <motion.article className="sm-service" key={String(title)} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true,amount:.15}}><ServiceIcon size={21}/><h3>{String(title)}</h3><p>{String(copy)}</p></motion.article>; })}
            </div>
          </div>
        </section>

        <section className="sm-section" style={{paddingTop:0}}>
          <div className="sm-wrap">
            <SectionHeading eyebrow="My workflow" title="A repeatable process for better work." copy="Clear stages keep the work focused, collaborative and accountable from the first brief to the monthly review."/>
            <div className="sm-process">
              {[
                ["Audit and direction","Understand the brand, audience, current performance and business goals."],
                ["Plan and create","Build the content calendar, creative direction, copy and publishing plan."],
                ["Publish and engage","Maintain consistency, manage conversations and respond to audience signals."],
                ["Measure and refine","Review the numbers, identify patterns and improve the next cycle."],
              ].map(([title,copy])=><motion.article className="sm-step" key={title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{once:true,amount:.2}}><h3>{title}</h3><p>{copy}</p></motion.article>)}
            </div>
          </div>
        </section>

        <section className="sm-wrap">
          <div className="sm-cta">
            <div><span className="sm-eyebrow">Let's make the next move</span><h2>Your brand deserves more than just another post.</h2><p>Let's build a social presence with a clear voice, consistent creative and performance you can actually learn from.</p></div>
            <a className="sm-btn sm-btn-primary" href="/#contact">Work with me <ArrowRight size={16}/></a>
          </div>
        </section>
      </main>
      <footer className="sm-wrap sm-footer"><span>© {new Date().getFullYear()} Great Emman-Wori · Social Media Management</span><a href="/" className="sm-back">Back to main portfolio ↑</a></footer>
    </div>
  );
}
