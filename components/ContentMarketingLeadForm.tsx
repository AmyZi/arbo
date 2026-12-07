'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';

export function ContentMarketingLeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    contact: '',
    product: '',
    brandStory: '',
    website: '', // honeypot
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          business: formData.company,
          contact: formData.contact,
          email: formData.contact.includes('@') ? formData.contact : '',
          phone: !formData.contact.includes('@') ? formData.contact : '',
          service: 'Content Marketing',
          message: `Produkt/Tjänst: ${formData.product}\nVarumärkesberättelse (1 mening): ${formData.brandStory}`,
          website: formData.website,
        }),
      });

      if (!response.ok) {
        throw new Error('Kunde inte skicka förfrågan just nu.');
      }

      setStatus('success');
      setFormData({
        name: '',
        company: '',
        contact: '',
        product: '',
        brandStory: '',
        website: '',
      });
    } catch {
      setStatus('error');
      setErrorMessage('Något gick fel vid sändning. Försök igen eller mejla oss direkt.');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-slate-900 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
        <h3 className="mt-4 text-xl font-semibold text-white">
          Tack! Vi har tagit emot dina uppgifter
        </h3>
        <p className="mt-2 text-sm text-slate-300">
          Vi går igenom ert företag och er varumärkesberättelse och återkommer
          inom kort med ett konkret innehållsförslag.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={formData.website}
        onChange={(e) => setFormData({ ...formData, website: e.target.value })}
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cm-name" className="block text-sm font-medium text-slate-200">
            Namn *
          </label>
          <input
            id="cm-name"
            type="text"
            required
            placeholder="Ditt för- och efternamn"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="cm-company" className="block text-sm font-medium text-slate-200">
            Företag *
          </label>
          <input
            id="cm-company"
            type="text"
            required
            placeholder="Företagsnamn AB"
            value={formData.company}
            onChange={(e) => setFormData({ ...formData, company: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cm-contact" className="block text-sm font-medium text-slate-200">
            Kontakt (e-post eller telefon) *
          </label>
          <input
            id="cm-contact"
            type="text"
            required
            placeholder="namn@foretag.se / 070-123 45 67"
            value={formData.contact}
            onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="cm-product" className="block text-sm font-medium text-slate-200">
            Produkt eller tjänst *
          </label>
          <input
            id="cm-product"
            type="text"
            required
            placeholder="Vad säljer eller erbjuder ni?"
            value={formData.product}
            onChange={(e) => setFormData({ ...formData, product: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="cm-story" className="block text-sm font-medium text-slate-200">
          Er varumärkesberättelse med en mening *
        </label>
        <input
          id="cm-story"
          type="text"
          required
          maxLength={220}
          placeholder="T.ex. Vi hjälper svenska byggföretag att spara tid med molnbaserad projektplanering."
          value={formData.brandStory}
          onChange={(e) => setFormData({ ...formData, brandStory: e.target.value })}
          className="mt-1.5 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
        />
      </div>

      {status === 'error' && (
        <p className="mt-4 text-sm text-rose-400">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="group mt-6 inline-flex w-full items-center justify-center rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400 disabled:opacity-60"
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