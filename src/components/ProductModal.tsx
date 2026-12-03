import { X } from "lucide-react";
import type { Perfume } from "../data";
import type { Language, TranslationKey } from "../i18n";

type Props = {
  perfume: Perfume;
  language: Language;
  t: Record<TranslationKey, string>;
  onClose: () => void;
  onAdd: (perfume: Perfume) => void;
};

export default function ProductModal({ perfume, language, t, onClose, onAdd }: Props) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close icon-button" onClick={onClose} aria-label={t.close}><X size={20} /></button>
        <div className="modal-image">
          <div className="product-image-placeholder" style={{ background: `radial-gradient(ellipse at 50% 70%, ${perfume.accent}66, transparent 62%), #14120f` }} />
          <img src={perfume.image} alt={perfume.name} onError={(event) => { event.currentTarget.style.display = "none"; }} />
          <span className="photo-house-label" aria-hidden="true"><i>LUXE PARFUM</i><b>{perfume.name}</b></span>
        </div>
        <div className="modal-info">
          <span className="eyebrow"><span />{perfume.family[language]}</span>
          <h2 id="modal-title">{perfume.name}</h2>
          <p className="modal-price">{perfume.price.toLocaleString("fr-FR")} MAD</p>
          <p className="modal-description">{perfume.description[language]}</p>
          <div className="note-table">
            <h3>{t.notes}</h3>
            {([[t.top, perfume.top[language]], [t.heart, perfume.heart[language]], [t.base, perfume.base[language]]] as const).map(([label, notes]) => (
              <div className="note-row" key={label}><span>{label}</span><p>{notes}</p></div>
            ))}
          </div>
          <p className="size-note"><span>{t.sizes}</span>{perfume.sizes}</p>
          <button className="button button-gold modal-add" onClick={() => onAdd(perfume)}>{t.addCart}<span>·</span>{perfume.price.toLocaleString("fr-FR")} MAD</button>
        </div>
      </section>
    </div>
  );
}
