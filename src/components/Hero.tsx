import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { TranslationKey } from "../i18n";
import { ScrollCue } from "./Navbar";

export default function Hero({ t }: { t: Record<TranslationKey, string> }) {
  return (
    <section className="hero-section" id="home">
      <div className="hero-photo">
        <img
          src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=2200&q=90"
          alt="Sculptural luxury perfume bottle in warm light"
          onError={(event) => { event.currentTarget.style.opacity = "0"; }}
        />
      </div>
      <div className="hero-shade" />
      <div className="hero-content">
        <div className="eyebrow hero-eyebrow"><span />{t.heroEyebrow}</div>
        <p className="hero-kicker">{t.heroKicker}</p>
        <h1>{t.heroTitle.split("\\n").map((line, index) => <span key={line}>{index > 0 && <em>{line}</em>}{index === 0 && line}</span>)}</h1>
        <p className="hero-description">{t.heroText}</p>
        <a className="button button-gold" href="#collections">{t.discover}<ArrowUpRight size={16} /></a>
      </div>
      <div className="hero-side-note">{t.heroSideNote}</div>
      <ScrollCue label={t.scroll} />
      <div className="hero-index"><span>01</span> — 06</div>
      <div className="hero-down"><ArrowDownRight size={20} /></div>
    </section>
  );
}
