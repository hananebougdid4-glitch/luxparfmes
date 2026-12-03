import { useEffect, useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Minus, Plus, ShoppingBag, X } from "lucide-react";
import AiStudio from "./components/AiStudio";
import DeferredBottle from "./components/DeferredBottle";
import ContactForm from "./components/ContactForm";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import Reviews from "./components/Reviews";
import { perfumes, type Perfume } from "./data";
import { copy, type Language, type TranslationKey } from "./i18n";
import logo from "./assets/luxe-mark.svg";

type CartLine = { perfume: Perfume; quantity: number };
type Category = "all" | Perfume["category"];

const categories: Category[] = ["all", "women", "men", "arabic", "french", "oriental", "unisex"];
const businessAddress = import.meta.env.VITE_BUSINESS_ADDRESS || "Marrakech, Morocco";

export default function App() {
  const [language, setLanguage] = useState<Language>("fr");
  const [category, setCategory] = useState<Category>("all");
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");
  const t = copy[language] as Record<TranslationKey, string>;
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.quantity * item.perfume.price, 0);
  const visiblePerfumes = useMemo(() => category === "all" ? perfumes : perfumes.filter((perfume) => perfume.category === category), [category]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.title = t.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.metaDescription);
  }, [language]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addToCart = (perfume: Perfume) => {
    setCart((current) => {
      const existing = current.find((item) => item.perfume.id === perfume.id);
      return existing
        ? current.map((item) => item.perfume.id === perfume.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { perfume, quantity: 1 }];
    });
    setToast(`${perfume.name} · ${t.cartAdded}`);
  };

  const changeQuantity = (perfumeId: string, delta: number) => {
    setCart((current) => current
      .map((item) => item.perfume.id === perfumeId ? { ...item, quantity: item.quantity + delta } : item)
      .filter((item) => item.quantity > 0));
  };

  return (
    <div className="app-shell">
      <Navbar language={language} setLanguage={setLanguage} t={t} cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero t={t} />

        <section className="manifesto section-pad">
          <div className="manifesto-rule" />
          <span className="eyebrow">{t.signature}</span>
          <p>{t.intro}</p>
          <ArrowDownRight className="manifesto-arrow" size={20} />
        </section>

        <section className="collection-section section-pad" id="collections">
          <div className="section-heading collection-heading">
            <div>
              <div className="eyebrow"><span />{t.collectionEyebrow}</div>
              <h2>{t.collectionTitle.split("\\n").map((line) => <span key={line}>{line}</span>)}</h2>
            </div>
            <p>{t.collectionText}</p>
          </div>
          <div className="category-list" role="group" aria-label={t.collections}>
            {categories.map((item) => (
              <button key={item} className={category === item ? "selected" : ""} onClick={() => setCategory(item)} aria-pressed={category === item}>
                {t[item === "all" ? "all" : item]}
              </button>
            ))}
          </div>
          <div className="product-grid">
            {visiblePerfumes.map((perfume) => <ProductCard key={perfume.id} perfume={perfume} language={language} t={t} onDetails={setSelectedPerfume} />)}
          </div>
          <p className="collection-footnote">{t.productFooter}</p>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="experience-image">
            <img src="https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=85" alt="Amber fragrance bottle in warm light" loading="lazy" onError={(event) => { event.currentTarget.style.opacity = "0"; }} />
            <div className="experience-image-caption"><span>01</span> {t.objectCaption}</div>
          </div>
          <div className="experience-copy">
            <div className="eyebrow"><span />{t.experienceEyebrow}</div>
            <h2>{t.experienceTitle.split("\\n").map((line) => <span key={line}>{line}</span>)}</h2>
            <p>{t.experienceText}</p>
            <DeferredBottle />
            <span className="drag-label">{t.drag}</span>
          </div>
        </section>

        <AiStudio t={t} language={language} />

        <section className="about-section section-pad" id="about">
          <div className="about-copy">
            <div className="eyebrow"><span />{t.aboutEyebrow}</div>
            <h2>{t.aboutTitle.split("\\n").map((line) => <span key={line}>{line}</span>)}</h2>
            <p>{t.aboutText}</p>
            <blockquote>{t.aboutQuote}</blockquote>
            <a className="text-link" href="#contact">{t.contact}<ArrowUpRight size={14} /></a>
          </div>
          <div className="about-visual">
            <img src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=85" alt="Fresh flowers gathered for a fragrance atelier" loading="lazy" onError={(event) => { event.currentTarget.style.opacity = "0"; }} />
            <div className="about-stamp"><span>{t.established}</span><strong>MMXXIV</strong><i>{t.country}</i></div>
            <div className="about-side-caption">{t.aboutCaption}</div>
          </div>
        </section>

        <Reviews t={t} language={language} />

        <section className="contact-section section-pad" id="contact">
          <div className="contact-intro">
            <div className="eyebrow"><span />{t.contactEyebrow}</div>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactText}</p>
            <div className="contact-detail"><span>✳</span><div><small>{t.email}</small><a href="mailto:bonjour@luxeparfum.ma">bonjour@luxeparfum.ma</a></div></div>
            <div className="contact-detail"><span>✳</span><div><small>{t.phone}</small><a href="tel:+212524000000">+212 524 00 00 00</a></div></div>
          </div>
          <ContactForm t={t} perfumes={perfumes} />
        </section>

        <section className="location-section">
          <div className="location-copy">
            <div className="eyebrow"><span />{t.visit}</div>
            <h2>{t.address}</h2>
            <p>{businessAddress}</p>
            <a className="button button-outline" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(businessAddress)}`} target="_blank" rel="noreferrer">{t.findUs}<ArrowUpRight size={15} /></a>
          </div>
          <div className="map-frame">
            <iframe title="LUXE PARFUM location map" src={`https://maps.google.com/maps?q=${encodeURIComponent(businessAddress)}&t=&z=13&ie=UTF8&iwloc=&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="map-label"><span>LP</span>LUXE PARFUM <i>·</i> {businessAddress}</div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand">
            <a className="brand-lockup" href="#home"><img className="brand-monogram" src={logo} alt="" /><span className="brand-name">LUXE <i>PARFUM</i></span></a>
            <p>{t.footerText}</p>
          </div>
          <div className="footer-links"><h3>{t.quickLinks}</h3><a href="#home">{t.home}</a><a href="#collections">{t.collections}</a><a href="#about">{t.about}</a><a href="#contact">{t.contact}</a></div>
          <div className="footer-links"><h3>{t.follow}</h3><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest <ArrowUpRight size={13} /></a><a href="mailto:bonjour@luxeparfum.ma">bonjour@luxeparfum.ma</a></div>
          <a className="back-top" href="#home" aria-label="Back to top"><ArrowUpRight size={20} /></a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} LUXE PARFUM. {t.rights}</span><span>{t.privacy}</span><span>{t.madeWith}</span></div>
      </footer>

      {selectedPerfume && <ProductModal perfume={selectedPerfume} language={language} t={t} onClose={() => setSelectedPerfume(null)} onAdd={(perfume) => { addToCart(perfume); setSelectedPerfume(null); }} />}
      {cartOpen && <div className="cart-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}>
        <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
          <div className="cart-heading"><div><span className="eyebrow"><span />LUXE PARFUM</span><h2 id="cart-title">{t.cart} <small>({cartCount})</small></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label={t.close}><X size={20} /></button></div>
          {cart.length === 0 ? <div className="cart-empty"><ShoppingBag size={26} strokeWidth={1} /><p>{t.cartEmpty}</p><a href="#collections" className="text-link" onClick={() => setCartOpen(false)}>{t.discover}<ArrowUpRight size={14} /></a></div> :
            <><div className="cart-items">{cart.map(({ perfume, quantity }) => <div className="cart-item" key={perfume.id}>
              <div className="cart-item-image"><img src={perfume.image} alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} /></div>
              <div className="cart-item-info"><strong>{perfume.name}</strong><span>{perfume.price.toLocaleString("fr-FR")} MAD</span>
                <div className="quantity-control"><button aria-label="Decrease quantity" onClick={() => changeQuantity(perfume.id, -1)}><Minus size={12} /></button><span>{quantity}</span><button aria-label="Increase quantity" onClick={() => changeQuantity(perfume.id, 1)}><Plus size={12} /></button></div>
              </div>
              <button className="remove-item" onClick={() => setCart((current) => current.filter((item) => item.perfume.id !== perfume.id))} aria-label={`Remove ${perfume.name}`}><X size={15} /></button>
            </div>)}</div>
            <div className="cart-summary"><div><span>{t.subtotal}</span><strong>{cartTotal.toLocaleString("fr-FR")} MAD</strong></div><a className="button button-gold" href="#contact" onClick={() => setCartOpen(false)}>{t.checkout}<ArrowUpRight size={16} /></a><small>{t.shippingNote}</small></div></>}
        </aside>
      </div>}
      {toast && <div className="toast-message" role="status">{toast}</div>}
    </div>
  );
}
