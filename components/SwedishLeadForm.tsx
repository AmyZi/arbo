"use client";

import { useRef, useState } from "react";

export function SwedishLeadForm() {
  const renderedAtRef = useRef<number>(Date.now());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: String(formData.get("name") || ""),
      email: String(formData.get("email") || ""),
      phone: String(formData.get("phone") || ""),
      business: String(formData.get("business") || ""),
      website: String(formData.get("website") || ""),
      plan: String(formData.get("plan") || "audit"),
      message: String(formData.get("message") || ""),
      confirm_human: formData.get("confirm_human") === "on",
      renderedAt: renderedAtRef.current,
      elapsedMs: Date.now() - renderedAtRef.current,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Något gick fel.");
        return;
      }

      // Fire Google Ads conversion event on successful lead
      if (typeof window !== "undefined" && typeof (window as any).gtag === "function") {
        (window as any).gtag("event", "conversion", {
          send_to: "AW-XXXXXXXXX/YOUR_CONVERSION_LABEL",
        });
      }

      setSubmitted(true);
      form.reset();
    } catch {
      setError("Kunde inte skicka förfrågan. Försök igen.");
    } finally {
      setLoading(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-border bg-card p-6 text-center">
        <h3 className="text-lg font-semibold">Tack för din förfrågan!</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Vi går igenom din webbplats och återkommer inom 24 timmar.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name" className="block text-sm font-medium">Namn *</label>
        <input id="name" name="name" type="text" required maxLength={100} className="mt-1 w-full rounded-lg border px-3 py-2" />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium">E-post *</label>
        <input id="email" name="email" type="email" required maxLength={200} className="mt-1 w-full rounded-lg border px-3 py-2" />
      </div>

      <div>
        <label htmlFor="website" className="block text-sm font-medium">Webbplats</label>
        <input id="website" name="website" type="url" placeholder="https://dittforetag.se" maxLength={300} className="mt-1 w-full rounded-lg border px-3 py-2" />
      </div>

      <div>
        <label htmlFor="plan" className="block text-sm font-medium">Vad behöver du hjälp med?</label>
        <select id="plan" name="plan" defaultValue="audit" className="mt-1 w-full rounded-lg border px-3 py-2">
          <option value="audit">Kostnadsfri SEO- & GEO-analys</option>
          <option value="rank">Rank & Track (Löpande SEO & GEO)</option>
          <option value="custom">Ny webbplats & teknisk SEO</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium">Meddelande</label>
        <textarea id="message" name="message" rows={4} maxLength={3000} className="mt-1 w-full rounded-lg border px-3 py-2" />
      </div>

      {/* Hidden honeypot checkbox */}
      <div className="sr-only" aria-hidden="true">
        <input type="checkbox" name="confirm_human" tabIndex={-1} autoComplete="off" />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-gradient-warm px-6 py-3 text-sm font-semibold text-white disabled:opacity-50"
      >
        {loading ? "Skickar..." : "Begär kostnadsfri analys"}
      </button>
    </form>
  );
}