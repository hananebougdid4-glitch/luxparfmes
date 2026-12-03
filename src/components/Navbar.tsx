import { useState } from "react";
import { ArrowDown, Menu, ShoppingBag, X } from "lucide-react";
import type { Language, TranslationKey } from "../i18n";
import logo from "../assets/luxe-mark.svg";

type Props = {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Record<TranslationKey, string>;
  cartCount: number;
  onCartClick: () => void;
};

const links = [
  ["home", "#home"],
  ["collections", "#collections"],
  ["about", "#about"],
  ["reviews", "#reviews"],
  ["contact", "#contact"],
] as const;

export default function Navbar({ language, setLanguage, t, cartCount, onCartClick }: Props) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="announcement">{t.announcement}</div>
      <header className="site-header">
        <a className="brand-lockup" href="#home" aria-label="LUXE PARFUM home" onClick={() => setMenuOpen(false)}>
          <img className="brand-monogram" src={logo} alt="" />
          <span className="brand-name">LUXE <i>PARFUM</i></span>
        </a>
        <nav className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          {links.map(([key, href]) => (
            <a key={key} href={href} onClick={() => setMenuOpen(false)}>{t[key]}</a>
          ))}
          <div className="mobile-languages">
            {(["fr", "ar", "en"] as Language[]).map((code) => (
              <button key={code} className={language === code ? "active" : ""} onClick={() => setLanguage(code)}>{code.toUpperCase()}</button>
            ))}
          </div>
        </nav>
        <div className="header-actions">
          <div className="language-switch" aria-label={t.selectLanguage}>
            {(["fr", "ar", "en"] as Language[]).map((code) => (
              <button key={code} aria-pressed={language === code} className={language === code ? "active" : ""} onClick={() => setLanguage(code)}>{code.toUpperCase()}</button>
            ))}
          </div>
          <button className="icon-button bag-button" onClick={onCartClick} aria-label={`${t.cart} (${cartCount})`}>
            <ShoppingBag size={18} strokeWidth={1.5} />
            <span>{cartCount}</span>
          </button>
          <button className="icon-button menu-button" aria-label={t.menu} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>
    </>
  );
}

export function ScrollCue({ label }: { label: string }) {
  return <a className="scroll-cue" href="#collections"><span>{label}</span><ArrowDown size={14} /></a>;
}
