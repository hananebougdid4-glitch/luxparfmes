import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import type { Perfume } from "../data";
import type { TranslationKey } from "../i18n";

type Props = { t: Record<TranslationKey, string>; perfumes: Perfume[] };

export default function ContactForm({ t, perfumes }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [demo, setDemo] = useState(false);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      perfume: String(formData.get("perfume") ?? ""),
      quantity: Number(formData.get("quantity") ?? 1),
      message: String(formData.get("message") ?? ""),
    };
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Order request failed.");
      setDemo(Boolean(result.demo));
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="order-form" onSubmit={submit}>
      <div className="form-grid">
        <label>{t.name}<input name="name" autoComplete="name" minLength={2} required placeholder=" " /></label>
        <label>{t.email}<input name="email" type="email" autoComplete="email" required placeholder=" " /></label>
        <label>{t.phone}<input name="phone" type="tel" autoComplete="tel" minLength={6} required placeholder=" " /></label>
        <label>{t.selectPerfume}
          <select name="perfume" required defaultValue="">
            <option value="" disabled>{t.selectPerfume}</option>
            {perfumes.map((perfume) => <option value={perfume.name} key={perfume.id}>{perfume.name} — {perfume.price.toLocaleString("fr-FR")} MAD</option>)}
          </select>
        </label>
        <label>{t.quantity}<input name="quantity" type="number" min="1" max="20" defaultValue="1" required /></label>
        <label className="form-message">{t.message}<textarea name="message" maxLength={1000} rows={3} /></label>
      </div>
      <button className="button button-gold form-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "…" : t.sendOrder}<ArrowUpRight size={16} /></button>
      {status === "success" && <p className="form-success" role="status"><Check size={17} />{t.orderSuccess}{demo && <small> · {t.demo}</small>}</p>}
      {status === "error" && <p className="form-error" role="alert">{t.orderError}</p>}
    </form>
  );
}
