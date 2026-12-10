import { useState } from "react";
import Seo from "../components/Seo";
import SubNav from "../components/SubNav";
import GraphicsHero from "../components/graphics/GraphicsHero";
import GraphicsToggle from "../components/graphics/GraphicsToggle";
import GraphicsWork from "../components/graphics/GraphicsWork";
import BrandingWork from "../components/graphics/BrandingWork";
import AdsWork from "../components/graphics/AdsWork";
import RateCard from "../components/graphics/RateCard";
import GraphicsFooter from "../components/graphics/GraphicsFooter";
import Contact from "../components/Contact";

type View = "graphics" | "branding" | "ads";

export default function Graphics() {
  const [view, setView] = useState<View>("graphics");

  return (
    <>
      <Seo page="graphics" />
      <SubNav current="graphics" badge="Graphics" />
      <main id="gx-content">
        <GraphicsHero />
        <GraphicsToggle view={view} setView={setView} />
        {view === "graphics" ? <GraphicsWork /> : view === "branding" ? <BrandingWork /> : <AdsWork />}
        <RateCard />
        <Contact />
      </main>
      <GraphicsFooter />
    </>
  );
}
