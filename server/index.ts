import "dotenv/config";
import express from "express";
import type { Request, Response } from "express";

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(express.json({ limit: "32kb" }));

type AiRequest = {
  message?: unknown;
  preference?: unknown;
  language?: unknown;
};

const demoReply = (prompt: string, recommendation: boolean, language: string) => {
  const text = prompt.toLowerCase();
  const locale = language === "ar" ? "ar" : language === "en" ? "en" : "fr";
  if (recommendation) {
    let match = "general";
    if (/oud|عود|orient|oriental/.test(text)) {
      match = "oud";
    } else if (/floral|rose|fleur|وردة|زهري/.test(text)) {
      match = "rose";
    } else if (/fresh|fraîch|citrus|citr|bergamot|منعش|حمضيات/.test(text)) {
      match = "fresh";
    }
    const recommendations: Record<string, Record<string, string>> = {
      oud: {
        fr: "Pour une signature orientale, découvrez Oud Royale : un oud profond, du safran lumineux et un fond d'ambre chaleureux.",
        en: "For an oriental signature, discover Oud Royale: deep oud, luminous saffron and a warm amber dry-down.",
        ar: "لبصمة شرقية، اكتشف عود رويال: عود عميق وزعفران مشرق وقاعدة من العنبر الدافئ.",
      },
      rose: {
        fr: "Je vous conseille Rose Éternelle : une rose veloutée, un cœur de pivoine et un sillage délicat de musc blanc.",
        en: "Try Rose Éternelle: velvety rose, a peony heart and a delicate trail of white musk.",
        ar: "أنصحك بعطر روز إيتيرنيل: ورد مخملي وقلب من الفاوانيا وأثر رقيق من المسك الأبيض.",
      },
      fresh: {
        fr: "Pour une sensation fraîche et lumineuse, essayez Néroli Solaire : néroli, bergamote et bois clairs.",
        en: "For a fresh, luminous feeling, try Néroli Solaire: neroli, bergamot and pale woods.",
        ar: "لإحساس منعش ومشرق، جرّب نيرولي سولير: زهر النارنج والبرغموت والأخشاب الفاتحة.",
      },
      general: {
        fr: "Pour commencer, explorez Santal Impérial : un santal crémeux, des épices douces et une élégance facile à porter.",
        en: "Start with Santal Impérial: creamy sandalwood, gentle spices and effortless elegance.",
        ar: "ابدأ بعطر سانتال إمبيريال: صندل كريمي وتوابل ناعمة وأناقة سهلة الارتداء.",
      },
    };
    return recommendations[match][locale];
  }
  const responses: Record<string, Record<string, string>> = {
    price: {
      fr: "Nos créations commencent à 690 MAD. Les prix et formats disponibles sont indiqués sur chaque fiche parfum.",
      en: "Our fragrances start at 690 MAD. Prices and available sizes are listed on each product page.",
      ar: "تبدأ أسعار عطورنا من 690 درهماً. تجد الأسعار والأحجام المتاحة في صفحة كل عطر.",
    },
    order: {
      fr: "Envoyez votre demande via le formulaire de commande et notre équipe vous recontactera pour confirmer la disponibilité et la livraison.",
      en: "Send your request through the order form and our team will contact you to confirm availability and delivery.",
      ar: "أرسل طلبك عبر نموذج الطلب وسيتواصل معك فريقنا لتأكيد التوفر والتوصيل.",
    },
    collection: {
      fr: "Notre collection réunit des créations florales, boisées et orientales. Dites-moi les notes que vous aimez et je vous guiderai.",
      en: "Our collection brings together floral, woody and oriental creations. Tell me which notes you enjoy and I'll guide you.",
      ar: "تجمع مجموعتنا بين العطور الزهرية والخشبية والشرقية. أخبرني بالنفحات التي تحبها وسأرشدك.",
    },
    greeting: {
      fr: "Bonjour, je suis LUXE AI. Je peux vous guider dans nos parfums, leurs notes et leurs prix. Quelle fragrance recherchez-vous ?",
      en: "Hello, I'm LUXE AI. I can guide you through our fragrances, notes and prices. What kind of scent are you looking for?",
      ar: "مرحباً، أنا لوكس AI. يمكنني مساعدتك في اكتشاف عطورنا ونفحاتها وأسعارها. ما نوع العطر الذي تبحث عنه؟",
    },
  };
  if (/price|prix|سعر|dh|mad/.test(text)) return responses.price[locale];
  if (/order|commande|livraison|delivery|طلب/.test(text)) return responses.order[locale];
  if (/collection|perfume|parfum|عطر/.test(text)) return responses.collection[locale];
  return responses.greeting[locale];
};

async function handleAi(req: Request<unknown, unknown, AiRequest>, res: Response, recommendation: boolean) {
  const input = recommendation ? req.body.preference : req.body.message;
  if (typeof input !== "string" || input.trim().length < 2 || input.length > 1200) {
    return res.status(400).json({ error: "Please enter a message between 2 and 1200 characters." });
  }

  // Provider credentials stay on the server; unconfigured installs receive an explicit demo response.
  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) {
    const language = ["fr", "en", "ar"].includes(String(req.body.language)) ? String(req.body.language) : "fr";
    return res.json({ reply: demoReply(input, recommendation, language), demo: true });
  }

  const systemPrompt = recommendation
    ? `You are LUXE AI, a helpful luxury fragrance advisor. Recommend only these store products: Rose Éternelle (floral/rose, 890 MAD), Oud Royale (oriental/oud, 1190 MAD), Santal Impérial (woody/sandalwood, 990 MAD), Neroli Solaire (fresh/citrus, 790 MAD). Respond in the language identified by this code: ${String(req.body.language ?? "fr")}. Be concise and never invent stock or order status.`
    : `You are LUXE AI for a Moroccan luxury perfume shop. Respond in the language identified by this code: ${String(req.body.language ?? "fr")}. You may discuss the catalog: Rose Éternelle (890 MAD), Oud Royale (1190 MAD), Santal Impérial (990 MAD), Neroli Solaire (790 MAD). For orders, direct customers to the order form; never invent order status.`;

  try {
    const upstream = await fetch(process.env.AI_API_URL ?? "https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: process.env.AI_MODEL ?? "gpt-4o-mini",
        messages: [{ role: "system", content: systemPrompt }, { role: "user", content: input.trim() }],
        max_tokens: 220,
      }),
      signal: AbortSignal.timeout(15000),
    });
    if (!upstream.ok) {
      console.error("AI provider returned", upstream.status);
      return res.status(502).json({ error: "The fragrance assistant is temporarily unavailable." });
    }
    const data = (await upstream.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) return res.status(502).json({ error: "The fragrance assistant returned an empty response." });
    return res.json({ reply, demo: false });
  } catch (error) {
    console.error("AI provider request failed:", error);
    return res.status(502).json({ error: "Could not reach the fragrance assistant. Please try again." });
  }
}

app.post("/api/ai/chat", (req, res) => void handleAi(req, res, false));
app.post("/api/ai/recommend", (req, res) => void handleAi(req, res, true));

app.post("/api/orders", async (req, res) => {
  const { name, email, phone, perfume, quantity, message } = req.body ?? {};
  if (
    typeof name !== "string" || name.trim().length < 2 ||
    typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    typeof phone !== "string" || phone.trim().length < 6 ||
    typeof perfume !== "string" || perfume.trim().length < 2 ||
    !Number.isInteger(quantity) || quantity < 1 || quantity > 20 ||
    (message !== undefined && (typeof message !== "string" || message.length > 1000))
  ) {
    return res.status(400).json({ error: "Please check your contact details and order information." });
  }

  const order = {
    name: name.trim(),
    email: email.trim(),
    phone: phone.trim(),
    perfume: perfume.trim(),
    quantity,
    message: typeof message === "string" ? message.trim() : "",
    createdAt: new Date().toISOString(),
  };
  const webhook = process.env.ORDER_WEBHOOK_URL;
  if (!webhook) {
    console.info("Demo order received:", { ...order, email: "[redacted]", phone: "[redacted]" });
    return res.status(202).json({
      message: "Your demo request was received. Add ORDER_WEBHOOK_URL on the server to send real orders.",
      demo: true,
    });
  }

  try {
    const upstream = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(order),
      signal: AbortSignal.timeout(10000),
    });
    if (!upstream.ok) {
      console.error("Order webhook returned", upstream.status);
      return res.status(502).json({ error: "We could not deliver your order request. Please contact the boutique." });
    }
    return res.status(201).json({ message: "Thank you. Our team will contact you shortly.", demo: false });
  } catch (error) {
    console.error("Order webhook request failed:", error);
    return res.status(502).json({ error: "We could not deliver your order request. Please try again." });
  }
});

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.listen(port, () => console.info(`LUXE PARFUM API listening on http://localhost:${port}`));
