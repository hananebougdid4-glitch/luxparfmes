import { ArrowUpRight } from "lucide-react";
import type { Perfume } from "../data";
import type { Language, TranslationKey } from "../i18n";

type Props = {
  perfume: Perfume;
  language: Language;
  t: Record<TranslationKey, string>;
  onDetails: (perfume: Perfume) => void;
};

export default function ProductCard({ perfume, language, t, onDetails }: Props) {
  return (
    <article className="product-card">
      <button className="product-visual" onClick={() => onDetails(perfume)} aria-label={`${t.details}: ${perfume.name}`}>
        <div className="product-image-placeholder" style={{ background: `radial-gradient(ellipse at 50% 70%, ${perfume.accent}55, transparent 62%), linear-gradient(145deg,#191714,#0c0b09)` }} />
        <img src={perfume.image} alt={perfume.name} loading="lazy" onError={(event) => { event.currentTarget.style.display = "none"; }} />
        <span className="photo-house-label" aria-hidden="true"><i>LUXE PARFUM</i><b>{perfume.name}</b></span>
        <span className="product-number">N° {String(perfume.id.length).padStart(2, "0")}</span>
        <span className="product-open"><ArrowUpRight size={17} /></span>
      </button>
      <div className="product-meta"><span>{perfume.family[language]}</span><span>{t.from} {perfume.price.toLocaleString("fr-FR")} MAD</span></div>
      <h3>{perfume.name}</h3>
      <p className="product-description">{perfume.description[language]}</p>
      <button className="text-link" onClick={() => onDetails(perfume)}>{t.details}<ArrowUpRight size={14} /></button>
    </article>
  );
}
