import { BackEndScreen, DesignScreen, FrontEndScreen, SCREEN_CSS, SeoScreen } from "./ServiceScreens";

const SERVICES = [
  { title: "Front End Development", sub: "React · Tailwind · Modern Interfaces", screen: <FrontEndScreen /> },
  { title: "Back End Development", sub: "Node.js · Express · Supabase", screen: <BackEndScreen /> },
  { title: "UI/UX Design", sub: "Figma · Wireframes · Prototypes", screen: <DesignScreen />, wide: true },
  { title: "SEO", sub: "Technical SEO · Schema · Core Web Vitals", screen: <SeoScreen />, wide: true },
];

export default function Services() {
  return (
    <section id="services" className="section" style={{background:"var(--bg)"}} aria-label="Services offered by Great Emman-Wori">
      <style>{SCREEN_CSS}</style>
      <div className="max-w-7xl mx-auto px-5">
        <div className="mb-14" data-aos="fade-up">
          <h2 style={{fontFamily:"Geist,Arial,sans-serif",fontSize:"clamp(28px,3.5vw,42px)",fontWeight:400,color:"var(--fg)",letterSpacing:"-0.04em",margin:"0 0 12px 0"}}>
            What I Build
          </h2>
          <p style={{fontFamily:"Arial,sans-serif",fontSize:15,color:"var(--fg-faint)",maxWidth:520,margin:0}}>
            Front end, back end, UI/UX design and SEO for brands, businesses, and founders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {SERVICES.map((s,i)=>(
            <article key={s.title} className={`glass rounded-2xl p-5 sm:p-6 flex flex-col${s.wide ? " lg:col-span-2 svc-wide" : ""}`}
              style={{borderColor:"var(--border)"}}
              data-aos="fade-up"
              data-aos-delay={i * 80}>
              <h3 className="font-heading text-lg font-semibold mb-1" style={{color:"var(--fg)"}}>{s.title}</h3>
              <p className="font-body text-xs mb-5" style={{color:"var(--accent-text)",letterSpacing:"0.04em"}}>{s.sub}</p>
              <div className="svc-stage flex-1">{s.screen}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
