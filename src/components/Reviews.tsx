import { Star } from "lucide-react";
import type { Language, TranslationKey } from "../i18n";

const reviews = {
  fr: [
    { name: "Salma B.", place: "Casablanca", text: "Rose Éternelle est devenue mon rituel du matin. Le sillage est délicat, mais on le remarque toujours." },
    { name: "Youssef A.", place: "Rabat", text: "Oud Royale a cette profondeur rare. La présentation est aussi soignée que la fragrance." },
    { name: "Meryem E.", place: "Marrakech", text: "Un très beau cadeau, et une équipe attentionnée. Néroli Solaire sent les vacances en Méditerranée." },
  ],
  en: [
    { name: "Salma B.", place: "Casablanca", text: "Rose Éternelle has become part of my morning ritual. The trail is delicate, yet always noticed." },
    { name: "Youssef A.", place: "Rabat", text: "Oud Royale has a rare depth. The presentation is every bit as considered as the fragrance." },
    { name: "Meryem E.", place: "Marrakech", text: "A beautiful gift and thoughtful service. Néroli Solaire feels like a Mediterranean escape." },
  ],
  ar: [
    { name: "سلمى ب.", place: "الدار البيضاء", text: "أصبح عطر روز إيتيرنيل جزءاً من طقوسي الصباحية. أثره رقيق لكنه يلفت الانتباه دائماً." },
    { name: "يوسف أ.", place: "الرباط", text: "يتميز عود رويال بعمق نادر، وتغليفه يضاهي جمال تركيبته." },
    { name: "مريم إ.", place: "مراكش", text: "هدية رائعة وخدمة راقية. نيرولي سولير يأخذك في رحلة إلى المتوسط." },
  ],
};

export default function Reviews({ t, language }: { t: Record<TranslationKey, string>; language: Language }) {
  return (
    <section className="reviews-section section-pad" id="reviews">
      <div className="section-heading centered">
        <div className="eyebrow"><span />{t.reviewsEyebrow}</div>
        <h2>{t.reviewsTitle}</h2>
      </div>
      <div className="review-grid">
        {reviews[language].map((review, index) => (
          <article className="review-card" key={review.name}>
            <div className="review-stars" aria-label={t.ratingLabel}>{Array.from({ length: 5 }, (_, star) => <Star key={star} size={12} fill="currentColor" />)}</div>
            <span className="review-mark">“</span>
            <p>{review.text}</p>
            <div className="review-author"><span className="review-avatar">0{index + 1}</span><div><strong>{review.name}</strong><small>{review.place}</small></div></div>
          </article>
        ))}
      </div>
      <p className="review-disclaimer">{t.reviewDemo}</p>
    </section>
  );
}
