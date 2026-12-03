import { useState, type FormEvent } from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Language, TranslationKey } from "../i18n";

type Props = { t: Record<TranslationKey, string>; language: Language };
type Reply = { reply: string; demo: boolean };

async function requestAi(endpoint: string, value: string, field: "message" | "preference", language: Language): Promise<Reply> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ [field]: value, language }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "The assistant is unavailable.");
  return data as Reply;
}

export default function AiStudio({ t, language }: Props) {
  const [preference, setPreference] = useState("");
  const [recommendation, setRecommendation] = useState("");
  const [recommendationDemo, setRecommendationDemo] = useState(true);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [chatDemo, setChatDemo] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const recommend = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await requestAi("/api/ai/recommend", preference, "preference", language);
      setRecommendation(result.reply);
      setRecommendationDemo(result.demo);
    } catch {
      setError(t.messageError);
    } finally {
      setLoading(false);
    }
  };

  const ask = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await requestAi("/api/ai/chat", question, "message", language);
      setAnswer(result.reply);
      setChatDemo(result.demo);
      setQuestion("");
    } catch {
      setError(t.messageError);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="ai-section section-pad" id="luxe-ai">
      <div className="ai-orbit orbit-one" /><div className="ai-orbit orbit-two" />
      <div className="section-heading ai-heading">
        <div className="eyebrow"><span />{t.aiEyebrow}</div>
        <h2>{t.aiTitle.split("\\n").map((line) => <span key={line}>{line}</span>)}</h2>
        <p>{t.aiText}</p>
        <div className="ai-mark"><Sparkles size={16} /><span>LUXE AI</span><i>{t.demo}</i></div>
      </div>
      <div className="ai-panels">
        <article className="ai-panel recommend-panel">
          <div className="panel-index">{t.discoverIndex}</div>
          <h3>{language === "ar" ? "اعثر على عطرك" : language === "en" ? "Find your fragrance" : "Trouvez votre fragrance"}</h3>
          <p>{language === "ar" ? "ما الروائح التي تحبها؟" : language === "en" ? "Tell us what you love to wear." : "Parlez-nous des notes que vous aimez."}</p>
          <form onSubmit={recommend}>
            <label className="sr-only" htmlFor="scent-preference">{t.preferenceLabel}</label>
            <textarea id="scent-preference" required minLength={2} maxLength={1200} value={preference} onChange={(event) => setPreference(event.target.value)} placeholder={t.prefPlaceholder} />
            <button className="button button-outline" disabled={loading}>{loading ? "…" : t.recommend}<ArrowUpRight size={15} /></button>
          </form>
          {recommendation && <div className="ai-response"><span>{recommendationDemo && <i>{t.demo} · </i>}LUXE AI</span><p>{recommendation}</p></div>}
        </article>
        <article className="ai-panel chat-panel">
          <div className="panel-index">{t.conciergeIndex}</div>
          <h3>{language === "ar" ? "اسأل لوكس AI" : language === "en" ? "Ask LUXE AI" : "Demandez à LUXE AI"}</h3>
          <p>{language === "ar" ? "المجموعات، المكونات، الأسعار." : language === "en" ? "Collections, notes, prices." : "Collections, notes, prix."}</p>
          <div className="chat-window" aria-live="polite">
            <div className="chat-message assistant-message"><span>LUXE AI</span><p>{language === "ar" ? "مرحباً، كيف أساعدك في اكتشاف عطرك؟" : language === "en" ? "Welcome. How can I help you find your fragrance?" : "Bienvenue. Comment puis-je vous aider à trouver votre parfum ?"}</p></div>
            {answer && <div className="chat-message assistant-message"><span>LUXE AI {chatDemo && `· ${t.demo}`}</span><p>{answer}</p></div>}
          </div>
          <form className="chat-form" onSubmit={ask}>
            <label className="sr-only" htmlFor="chat-question">{t.chatLabel}</label>
            <input id="chat-question" required minLength={2} maxLength={1200} value={question} onChange={(event) => setQuestion(event.target.value)} placeholder={t.chatPlaceholder} />
            <button className="icon-button" disabled={loading} aria-label={t.ask}><ArrowUpRight size={18} /></button>
          </form>
        </article>
      </div>
      {error && <p className="form-error ai-error" role="alert">{error}</p>}
      <p className="ai-footnote">{t.aiNote}</p>
    </section>
  );
}
