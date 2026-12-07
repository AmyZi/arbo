import type { Metadata } from 'next';
import {
  ArrowRight,
  Clapperboard,
  Film,
  PenTool,
  Sparkles,
} from 'lucide-react';
import { siteConfig } from '@/lib/content';
import { ContentMarketingLeadForm } from '@/components/ContentMarketingLeadForm';
import { FAQ } from '@/components/sections/FAQ';
import { Reveal, GradientText } from '@/components/motion/Reveal';

const pageUrl = `${siteConfig.url}/content-marketing`;

export const metadata: Metadata = {
  title: 'Social Media Content & Videoproduktion för företag | ArboWeb',
  description:
    'Vi skriver manus, regisserar och producerar träffsäkert innehåll för Instagram Reels, TikTok, LinkedIn och YouTube. Få en helhetslösning som bygger varumärke och driver affärer.',
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    title: 'Social Media Content – Manus, Regi & Produktion | ArboWeb',
    description:
      'Från idé och manus till inspelning, klippning och publicering. Vi hjälper företag att synas med innehåll som fångar uppmärksamhet och konverterar.',
    url: pageUrl,
    siteName: 'ArboWeb',
    locale: 'sv_SE',
    type: 'website',
  },
};

const faqs = [
  {
    question: 'Vad ingår när ni tar hand om vårt sociala medie-innehåll?',
    answer:
      'Vi sköter hela kedjan: idéutveckling, manus och hooks, personregi och inspelning (på plats eller på distans), klippning, ljuddesign, textning och publiceringsfärdiga format anpassade för varje kanal.',
  },
  {
    question: 'Vilka kanaler och format producerar ni innehåll för?',
    answer:
      'Vi producerar främst kortformat och video för Instagram Reels, TikTok, LinkedIn och YouTube Shorts, samt tillhörande bildkaruseller och konverterande inläggstexter.',
  },
  {
    question: 'Måste vi själva veta vad vi ska säga framför kameran?',
    answer:
      'Nej. Utifrån ert erbjudande och er varumärkesberättelse tar vi fram färdiga manus, talpunkter och regi så att det känns naturligt och tryggt under inspelningen.',
  },
  {
    question: 'Hur kopplas vårt sociala innehåll ihop med vår webbplats och SEO?',
    answer:
      'Eftersom vi även bygger och optimerar webbplatser säkerställer vi att era videos, rubriker och landningssidor hänger ihop – så att trafiken från sociala medier faktiskt leder till förfrågningar och affärer.',
  },
];

const pillars = [
  {
    icon: PenTool,
    title: '1. Idé, koncept & manus',
    text: 'Vi tar fram vassa hooks, storyboards och manus byggda kring er varumärkesberättelse och era kunders verkliga frågor – så att ni fångar uppmärksamheten under de första två sekunderna.',
  },
  {
    icon: Clapperboard,
    title: '2. Regi & inspelning',
    text: 'Tydlig regi av bildutsnitt, ljus, tonalitet och leverans framför kameran. Vi styr inspelningen steg för steg så att ni slipper gissa vad som fungerar.',
  },
  {
    icon: Film,
    title: '3. Klippning & kanaloptimering',
    text: 'Rapp klippning, dynamisk textning, ljud och sökbara captions anpassade för Instagram, TikTok, LinkedIn och YouTube – redo att publiceras och konvertera.',
  },
];

const steps = [
  {
    step: '1',
    title: 'Varumärke & målgrupp',
    desc: 'Vi går igenom er produkt, tonalitet, målgrupp och vilka kanaler som ger bäst effekt.',
  },
  {
    step: '2',
    title: 'Manus & innehållsplan',
    desc: 'Färdiga idéer, hooks och inspelningsmanus för en hel månads innehåll åt gången.',
  },
  {
    step: '3',
    title: 'Regi & produktion',
    desc: 'Effektiv inspelning följt av klippning, textning och grafisk anpassning.',
  },
  {
    step: '4',
    title: 'Publicering & uppföljning',
    desc: 'Leverans och publicering med fokus på räckvidd, engagemang och nya kundkontakter.',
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
        name: 'Social Media Content & Videoproduktion för företag | ArboWeb',
        description:
          'Manus, regi och produktion av social media-innehåll för företag i Sverige.',
        inLanguage: 'sv-SE',
        isPartOf: { '@id': `${siteConfig.url}#website` },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: 'Social Media Content & Videoproduktion',
        serviceType: 'Content Production, Manus och Regi för Sociala Medier',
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
          'Idé, manusförfattande, regi, inspelning och redigering av video och innehåll för Instagram, TikTok, LinkedIn och YouTube.',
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
            name: 'Social Media Content',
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
        <div className="pointer-events-none absolute inset-0 bg-mesh-warm" />
        <div className="pointer-events-none absolute inset-0 bg-grid mask-fade-b opacity-60" />
        <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-warm opacity-20 blur-[120px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-center lg:text-left">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm font-medium text-orange-700 dark:text-orange-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Manus, Regi &amp; Social Media Produktion</span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Social Media Content som{' '}
                <GradientText>bygger varumärke och driver affärer</GradientText>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0">
                Vi skriver manus, regisserar och producerar träffsäkert innehåll
                för Instagram, TikTok, LinkedIn och YouTube. Från första idé till
                färdigklippt video – byggt för att stoppa scrollen och göra tittare
                till kunder.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:justify-start">
                <a
                  href="#kontaktformular"
                  className="group inline-flex h-12 items-center justify-center gap-1.5 rounded-xl bg-gradient-warm px-6 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40 hover:brightness-105"
                >
                  Få ett konceptförslag för ert varumärke
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#metod"
                  className="inline-flex h-12 items-center justify-center rounded-xl border border-border bg-background/60 px-6 text-sm font-semibold text-foreground backdrop-blur-sm transition hover:border-orange-500/40 hover:text-orange-600 dark:hover:text-orange-400"
                >
                  Se hur vi producerar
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
              Varför kvalitet slår kvantitet
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Sluta posta utan plan – låt oss{' '}
              <GradientText>skriva, regissera och producera</GradientText>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              De flesta företag har varken tid eller struktur för att hålla ett
              jämnt flöde av engagerande video och inlägg. Utan tydlig regi och
              stark berättelse försvinner innehållet i flödet. Vi tar helhetsansvar
              för er kreativa produktion och kopplar den direkt till er digitala
              närvaro.
            </p>
          </Reveal>

          <div id="metod" className="mt-14 scroll-mt-24">
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Från manus till färdig produktion i tre steg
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
        <div className="pointer-events-none absolute inset-0 bg-dots opacity-40" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
              Produktionsflöde
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Från idé till <GradientText>publicerat innehåll</GradientText>
            </h2>
            <p className="mt-4 text-muted-foreground">
              En smidig och repeterbar process där du slipper fastna i teknik,
              manusskrivande och redigering.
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
            Vanliga frågor om{' '}
            <GradientText>Social Media Content &amp; Produktion</GradientText>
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
                Starta er produktion
              </span>
              <h2
                id="kontaktformular-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Berätta om ert varumärke – så tar vi fram ett konkret innehållsförslag
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Fyll i fem korta uppgifter om ert företag, er produkt och er
                varumärkesberättelse. Vi återkommer med idéer på format, manus och
                upplägg för era sociala kanaler.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Manus, regi och färdigklippt video i ett upplägg</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Anpassat för Reels, TikTok, LinkedIn och YouTube</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Kostnadsfritt första konceptförslag utan bindning</span>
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