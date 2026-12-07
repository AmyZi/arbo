'use client';

import { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

const inputClass =
  'mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition focus:border-orange-500/60 focus:outline-none focus:ring-2 focus:ring-orange-500/20';

const labelClass = 'block text-sm font-medium text-foreground';

export function ContentMarketingLeadForm() {
  const renderedAtRef = useRef<number>(Date.now());
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    const form = e.currentTarget;
    const data = new FormData(form);
    const get = (key: string) => String(data.get(key) || '').trim();

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: get('name'),
          business: get('company'),
          email: get('email'),
          phone: get('phone'),
          message: `Tjänst: Content Marketing\nProdukt/Tjänst: ${get('product')}\nVarumärkesberättelse (1 mening): ${get('brandStory')}`,
          // Honeypot checkbox + timing, same as the other lead forms
          confirm_human: data.get('confirm_human') === 'on',
          renderedAt: renderedAtRef.current,
          elapsedMs: Date.now() - renderedAtRef.current,
        }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        throw new Error(body?.error || 'Kunde inte skicka förfrågan just nu.');
      }

      setStatus('success');
      form.reset();
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : 'Något gick fel vid sändning. Försök igen eller mejla oss direkt.'
      );
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-orange-500/30 bg-card p-8 text-center shadow-lg shadow-orange-500/5">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-warm text-white shadow-lg shadow-orange-500/25">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
          Tack! Vi har tagit emot dina uppgifter
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Vi går igenom ert företag och er varumärkesberättelse och återkommer
          inom 24 timmar med ett konkret innehållsförslag.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-border/60 bg-card p-6 shadow-sm sm:p-8"
    >
      {/* Honeypot checkbox (never seen or checked by real visitors) */}
      <div className="sr-only" aria-hidden="true">
        <input type="checkbox" name="confirm_human" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cm-name" className={labelClass}>
            Namn *
          </label>
          <input
            id="cm-name"
            name="name"
            type="text"
            required
            maxLength={100}
            placeholder="Ditt för- och efternamn"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cm-company" className={labelClass}>
            Företag *
          </label>
          <input
            id="cm-company"
            name="company"
            type="text"
            required
            maxLength={150}
            placeholder="Företagsnamn AB"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cm-email" className={labelClass}>
            E-post *
          </label>
          <input
            id="cm-email"
            name="email"
            type="email"
            required
            maxLength={200}
            placeholder="namn@foretag.se"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cm-phone" className={labelClass}>
            Telefon <span className="font-normal text-muted-foreground">(valfritt)</span>
          </label>
          <input
            id="cm-phone"
            name="phone"
            type="tel"
            maxLength={50}
            placeholder="070-123 45 67"
            className={inputClass}
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cm-product" className={labelClass}>
          Produkt eller tjänst *
        </label>
        <input
          id="cm-product"
          name="product"
          type="text"
          required
          maxLength={300}
          placeholder="Vad säljer eller erbjuder ni?"
          className={inputClass}
        />
      </div>

      <div className="mt-5">
        <label htmlFor="cm-story" className={labelClass}>
          Er varumärkesberättelse med en mening *
        </label>
        <input
          id="cm-story"
          name="brandStory"
          type="text"
          required
          maxLength={220}
          placeholder="T.ex. Vi hjälper svenska byggföretag att spara tid med molnbaserad projektplanering."
          className={inputClass}
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="group mt-6 inline-flex h-12 w-full items-center justify-center rounded-xl bg-gradient-warm px-6 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40 hover:brightness-105 disabled:opacity-60"
      >
        {status === 'submitting' ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Skickar förfrågan...
          </>
        ) : (
          <>
            Skicka &amp; få innehållsförslag
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </form>
  );
}