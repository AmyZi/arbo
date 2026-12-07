import type { Metadata } from 'next';
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { siteConfig } from '@/lib/content';
import { ContentMarketingLeadForm } from '@/components/ContentMarketingLeadForm';

const pageUrl = `${siteConfig.url}/content-marketing`;

export const metadata: Metadata = {
  title: 'Content Marketing & AI-innehållsstrategi för företag | ArboWeb',
  description:
    'Utvecklarledd content marketing och innehållsstrategi som rankar på Google och citeras av ChatGPT, Gemini och Perplexity. Få skräddarsytt innehåll som driver affärer.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Content Marketing som driver kunder på Google och i AI-sök | ArboWeb',
    description:
      'Vi kombinerar sökdata, AI-optimering (GEO) och teknisk SEO för att skapa innehåll som dina kunder faktiskt hittar och litar på.',
    url: pageUrl,
    siteName: 'ArboWeb',
    locale: 'sv_SE',
    type: 'website',
  },
};

const faqs = [
  {
    question: 'Vad är skillnaden mellan vanlig content marketing och AI-anpassat innehåll?',
    answer:
      'Traditionell content marketing fokuserar enbart på nyckelord för Googles klassiska sökresultat. AI-anpassat innehåll (GEO) struktureras även med tydliga direkt-svar, entitetssamband och JSON-LD-schema så att ChatGPT, Gemini och Google AI Overviews enkelt kan citera och rekommendera ditt företag.',
  },
  {
    question: 'Hur snabbt ger content marketing resultat i form av fler kunder?',
    answer:
      'De första indikationerna i Google Search Console syns ofta inom 3–6 veckor efter publicering och indexering. Kontinuerlig tillväxt av kvalificerade förfrågningar byggs upp över 3–6 månader i takt med att dina ämneskluster stärker hela webbplatsens auktoritet.',
  },
  {
    question: 'Skriver ni texterna åt oss eller behöver vi ta fram underlag själva?',
    answer:
      'Vi sköter hela processen: sökordsanalys, struktur, copywriting, teknisk publicering och strukturerad data. Du behöver bara ge oss en kort bild av ditt erbjudande och din varumärkesberättelse så tar vi fram färdiga utkast för ditt godkännande.',
  },
  {
    question: 'Passar content marketing även för mindre företag och lokala tjänster?',
    answer:
      'Ja. Små och medelstora företag vinner ofta snabbast på nischade, köpdrivna artiklar och tjänstesidor som svarar på kundernas konkreta frågor före köp – utan att behöva konkurrera med dyra annonser om varje klick.',
  },
];

export default function ContentMarketingPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: 'Content Marketing & AI-innehållsstrategi för företag | ArboWeb',
        description:
          'Utvecklarledd content marketing och GEO-anpassad innehållsstrategi för små och medelstora företag i Sverige.',
        inLanguage: 'sv-SE',
        isPartOf: { '@id': `${siteConfig.url}#website` },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Content Marketing & Innehållsstrategi',
        serviceType: 'Content Marketing och AI-SEO',
        provider: {
          '@type': 'Organization',
          name: 'ArboWeb (ARBO AB)',
          url: siteConfig.url,
        },
        areaServed: {
          '@type': 'Country',
          name: 'Sverige',
        },
        description:
          'Strategi, copywriting, teknisk on-page SEO och strukturerad data (JSON-LD) som ökar synligheten på Google och i AI-sökmotorer.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Startsida',
            item: siteConfig.url,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Content Marketing',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 py-20 text-white sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.16),transparent_50%)]" />
        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3.5 py-1 text-xs font-medium text-sky-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Content Marketing &amp; GEO för svenska företag</span>
          </div>

          <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Content Marketing som ger fler kunder på Google och i AI-sök
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
            Sluta publicera texter som ingen läser. Vi kombinerar sökdata, skarp
            copywriting och teknisk struktur så att ditt företag rankar högt i
            sökresultaten och rekommenderas direkt i ChatGPT, Gemini och Google AI
            Overviews.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#kontaktformular"
              className="group inline-flex items-center rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Få ett innehållsförslag för ditt företag
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#metod"
              className="inline-flex items-center rounded-xl border border-slate-700 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Se hur vi arbetar
            </a>
          </div>
        </div>
      </section>

      {/* PROBLEM / CONTEXT SECTION */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Varför traditionellt bloggande inte räcker 2026
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Sökbeteendet har förändrats i grunden. Kunder ställer hela frågor till
            Google och AI-assistenter innan de tar kontakt – och generiska AI-texter
            utan egen expertis filtreras bort. För att vinna affärer idag krävs
            innehåll med tydlig auktoritet, konkret kundnytta och maskinläsbar
            struktur.
          </p>
        </div>

        {/* 3 PILLARS */}
        <div id="metod" className="mt-14 scroll-mt-24">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Så bygger vi innehåll som rankar och konverterar
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                1. Sökords- och AI-frågeanalys
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Vi kartlägger exakt vilka problem, jämförelser och köpfrågor dina
                bästa kunder söker efter – både i Google Search Console och i
                konversationsbaserade AI-sökningar.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white">
                <FileText className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                2. Strukturerat innehåll &amp; JSON-LD
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Varje sida byggs med logisk rubrikhierarki, skarpa sammanfattningar
                och semantisk schema-data så att både människor och språkmodeller
                förstår varför ditt erbjudande är bäst.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-600 text-white">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-slate-900">
                3. Konvertering &amp; mätbar tillväxt
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Trafik utan affärer är meningslös. Vi kopplar varje artikel och
                tjänstesida till tydliga nästa steg, spårbara formulär och löpande
                optimering baserad på verklig data.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* WORKFLOW SECTION */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Vår arbetsprocess från analys till publicering
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Du arbetar direkt med utvecklare och SEO-strateg utan onödiga
            mellanhänder.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: 'Steg 01',
                title: 'Nuläge & sökdata',
                desc: 'Genomgång av din nuvarande sajt, konkurrenter och kommersiella sökord.',
              },
              {
                step: 'Steg 02',
                title: 'Innehållsplan & struktur',
                desc: 'Prioriterad lista över landningssidor och guider med tydlig SEO-hierarki.',
              },
              {
                step: 'Steg 03',
                title: 'Produktion & schema',
                desc: 'Vi skriver texterna utifrån ditt varumärke och lägger till teknisk metadata.',
              },
              {
                step: 'Steg 04',
                title: 'Indexering & uppföljning',
                desc: 'Publicering, indexeringsbegäran och uppföljning av ranking och leads.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                  {item.step}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Vanliga frågor om Content Marketing &amp; AI-innehåll
        </h2>

        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((faq) => (
            <div key={faq.question} className="py-6">
              <h3 className="text-lg font-semibold text-slate-900">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA & LEAD FORM SECTION */}
      <section
        id="kontaktformular"
        className="scroll-mt-24 border-t border-slate-200 bg-slate-950 py-20 text-white"
      >
        <div className="mx-auto grid max-w-5xl gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Berätta om ditt företag — så tar vi fram ett konkret upplägg
            </h2>
            <p className="mt-4 text-slate-300">
              Fyll i fem korta uppgifter om ditt företag, din produkt och er
              varumärkesberättelse. Vi återkommer med förslag på innehåll och
              sökord anpassade för er målgrupp.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                <span>Kostnadsfri genomgång utan bindning</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                <span>Anpassat för både Google SEO och AI-sök</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                <span>Direktkontakt med utvecklare &amp; strateg i Göteborg</span>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <ContentMarketingLeadForm />
          </div>
        </div>
      </section>
    </main>
  );
}