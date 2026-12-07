import type { Metadata } from 'next';
import {
  ArrowRight,
  FileText,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { siteConfig } from '@/lib/content';
import { ContentMarketingLeadForm } from '@/components/ContentMarketingLeadForm';
import { FAQ } from '@/components/sections/FAQ';
import { Reveal, GradientText } from '@/components/motion/Reveal';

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

const pillars = [
  {
    icon: Search,
    title: '1. Sökords- och AI-frågeanalys',
    text: 'Vi kartlägger exakt vilka problem, jämförelser och köpfrågor dina bästa kunder söker efter – både i Google Search Console och i konversationsbaserade AI-sökningar.',
  },
  {
    icon: FileText,
    title: '2. Strukturerat innehåll & JSON-LD',
    text: 'Varje sida byggs med logisk rubrikhierarki, skarpa sammanfattningar och semantisk schema-data så att både människor och språkmodeller förstår varför ditt erbjudande är bäst.',
  },
  {
    icon: TrendingUp,
    title: '3. Konvertering & mätbar tillväxt',
    text: 'Trafik utan affärer är meningslös. Vi kopplar varje artikel och tjänstesida till tydliga nästa steg, spårbara formulär och löpande optimering baserad på verklig data.',
  },
];

const steps = [
  {
    step: '1',
    title: 'Nuläge & sökdata',
    desc: 'Genomgång av din nuvarande sajt, konkurrenter och kommersiella sökord.',
  },
  {
    step: '2',
    title: 'Innehållsplan & struktur',
    desc: 'Prioriterad lista över landningssidor och guider med tydlig SEO-hierarki.',
  },
  {
    step: '3',
    title: 'Produktion & schema',
    desc: 'Vi skriver texterna utifrån ditt varumärke och lägger till teknisk metadata.',
  },
  {
    step: '4',
    title: 'Indexering & uppföljning',
    desc: 'Publicering, indexeringsbegäran och uppföljning av ranking och leads.',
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* HERO */}
      <section className="relative overflow-hidden pb-20 pt-24 sm:pb-28 sm:pt-28">
        <div className="absolute inset-0 bg-mesh-warm" />
        <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
        <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-warm opacity-20 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-center lg:text-left">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-700 dark:text-orange-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Content Marketing &amp; GEO för svenska företag</span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Content Marketing som ger{' '}
                <GradientText>fler kunder på Google och i AI-sök</GradientText>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
                Sluta publicera texter som ingen läser. Vi kombinerar sökdata, skarp
                copywriting och teknisk struktur så att ditt företag rankar högt i
                sökresultaten och rekommenderas direkt i ChatGPT, Gemini och Google
                AI Overviews.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
                <a
                  href="#kontaktformular"
                  className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-gradient-warm px-6 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40 hover:brightness-105"
                >
                  Få ett innehållsförslag för ditt företag
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#metod"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background/60 px-6 text-sm font-semibold text-foreground backdrop-blur-sm transition hover:border-orange-500/40 hover:text-orange-600 dark:hover:text-orange-400"
                >
                  Se hur vi arbetar
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROBLEM + 3 PILLARS */}
      <section className="relative py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
              Varför det räcker inte att blogga
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Varför traditionellt bloggande inte räcker{' '}
              <GradientText>2026</GradientText>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Sökbeteendet har förändrats i grunden. Kunder ställer hela frågor till
              Google och AI-assistenter innan de tar kontakt – och generiska AI-texter
              utan egen expertis filtreras bort. För att vinna affärer idag krävs
              innehåll med tydlig auktoritet, konkret kundnytta och maskinläsbar
              struktur.
            </p>
          </Reveal>

          <div id="metod" className="mt-14 scroll-mt-24">
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Så bygger vi innehåll som rankar och konverterar
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {pillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <Reveal key={pillar.title} delay={i * 0.06}>
                    <article className="h-full rounded-2xl border border-border/60 bg-card/70 p-7 shadow-sm backdrop-blur-sm transition hover:border-orange-500/40 hover:shadow-lg hover:shadow-orange-500/5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-warm text-white shadow-lg shadow-orange-500/25">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold text-foreground">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {pillar.text}
                      </p>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="relative overflow-hidden border-y border-border/50 bg-muted/20 py-16 sm:py-24">
        <div className="absolute inset-0 bg-dots opacity-40" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
              Arbetsprocess
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Från analys till <GradientText>publicering</GradientText>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Du arbetar direkt med utvecklare och SEO-strateg utan onödiga
              mellanhänder.
            </p>
          </Reveal>

          <div className="relative mt-14">
            <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent lg:block" />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((item, i) => (
                <Reveal key={item.step} delay={i * 0.06} className="text-center">
                  <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/30 bg-background shadow-lg shadow-orange-500/10">
                    <span className="font-display text-xl font-bold text-gradient-warm">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ (shared site component) */}
      <FAQ
        eyebrow="FAQ"
        title={
          <>
            Vanliga frågor om Content Marketing &amp;{' '}
            <GradientText>AI-innehåll</GradientText>
          </>
        }
        items={faqs}
      />

      {/* CTA + LEAD FORM */}
      <section
        id="kontaktformular"
        aria-labelledby="kontaktformular-heading"
        className="relative scroll-mt-24 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:p-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                Kostnadsfritt innehållsförslag
              </span>
              <h2
                id="kontaktformular-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Berätta om ditt företag – så tar vi fram ett konkret upplägg
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Fyll i några korta uppgifter om ditt företag, din produkt och er
                varumärkesberättelse. Vi återkommer med förslag på innehåll och
                sökord anpassade för er målgrupp.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Kostnadsfri genomgång utan bindning</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Anpassat för både Google SEO och AI-sök</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Direktkontakt med utvecklare &amp; strateg i Göteborg</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <ContentMarketingLeadForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}