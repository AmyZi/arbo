import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Reveal, GlowBadge, GradientText } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { Pricing } from '@/components/sections/Pricing';
import { FAQ } from '@/components/sections/FAQ';
import { About } from '@/components/sections/About';
import { JsonLd } from '@/components/JsonLd';
import { baseNodes, webPage, breadcrumbs, service, faqEntities, graph } from '@/lib/schema';
import { boraFaqs } from '@/lib/content-sv';
import { GetStartedForm } from './get-started/GetStartedForm';
import { Services, Process } from './webbyra-boras/Sections';

const path = '/';
const TITLE = 'Webbyrå & SEO-byrå i Borås – Prisvärd SEO med AI | ArboWeb';
const DESCRIPTION =
  'ArboWeb är en utvecklarledd digital byrå och webbyrå i Borås & Sandared. Vi bygger snabba hemsidor och erbjuder prisvärd sökmotoroptimering och SEO med AI för att skala ditt företag.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: '/',
    languages: {
      'sv-SE': '/',
      'en-US': '/en',
      'x-default': '/',
    },
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: path,
    siteName: 'ArboWeb',
    locale: 'sv_SE',
    type: 'website',
  },
};

export default function HomePage() {
  const data = graph([
    ...baseNodes(),
    webPage({
      path,
      name: TITLE,
      description: DESCRIPTION,
      lang: 'sv-SE',
      type: 'FAQPage',
      hasBreadcrumb: true,
      mainEntity: faqEntities(boraFaqs.map((f) => ({ q: f.question, a: f.answer }))),
    }),
    breadcrumbs(path, [{ name: 'Hem', path: '/' }]),
    {
      ...service({
        path,
        name: 'Webbyrå och SEO-byrå i Borås',
        serviceType: 'Webbutveckling, lokal SEO, SEO med AI, Google Ads och innehållsstrategi',
        description: DESCRIPTION,
        audience: 'Småföretag',
      }),
      areaServed: [
        { '@type': 'City', name: 'Borås' },
        { '@type': 'City', name: 'Sandared' },
        { '@type': 'City', name: 'Dalsjöfors' },
        { '@type': 'City', name: 'Lidköping' },
        { '@type': 'City', name: 'Göteborg' },
        { '@type': 'City', name: 'Viskafors' },
        { '@type': 'AdministrativeArea', name: 'Västra Götaland' },
        { '@type': 'Country', name: 'Sverige' },
      ],
    },
  ]);

  return (
    <>
      <JsonLd data={data} />
      <main lang="sv" className="pt-16">
        {/* Hero */}
        <section className="relative overflow-hidden py-20 sm:py-28">
          <div className="absolute inset-0 bg-mesh-warm" />
          <div className="absolute inset-0 bg-grid mask-fade-b opacity-40" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Reveal>
              <GlowBadge>
                <Sparkles className="h-3.5 w-3.5" />
                Webbyrå &amp; SEO-byrå i Borås
              </GlowBadge>
              <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tighter text-foreground sm:text-5xl">
                Webbyrå i Borås som skalar ditt företag med{' '}
                <GradientText>hemsidor &amp; SEO med AI.</GradientText>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Det smartaste och mest prisvärda sättet att växa digitalt. Du pratar direkt
                med utvecklaren som bygger din sajt, utan dyra byråmellanhänder.
              </p>
              <Button
                asChild
                size="lg"
                className="mt-8 h-12 rounded-xl bg-gradient-warm px-8 text-white hover:opacity-90"
              >
                <a href="#kontakt">
                  Begär kostnadsfri SEO-analys
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </Reveal>

            <Reveal delay={0.1}>
              {/* Illustration of the page's own Google result */}
              <div className="serp-card" aria-hidden="true">
                <p className="serp-url">www.arboweb.com</p>
                <p className="serp-title">{TITLE}</p>
                <p className="serp-desc">{DESCRIPTION}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* AI-SEO Summary Block (GEO + Local Search Alignment) */}
        <section
          id="sammanfattning"
          aria-labelledby="ai-seo-heading"
          className="relative border-y border-border/50 bg-muted/20 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <article className="rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:p-10">
                <span className="text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                  Sammanfattning · Digital byrå i Borås &amp; Sandared
                </span>
                <h2
                  id="ai-seo-heading"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
                >
                  Det mest prisvärda sättet att skala ditt företag med{' '}
                  <GradientText>sökmotoroptimering och AI</GradientText>
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  ArboWeb är en utvecklarledd <strong>digital byrå och SEO-byrå i Borås</strong>{' '}
                  som hjälper småföretag i hela Sjuhärad – från centrala Borås till{' '}
                  <strong>Sandared</strong> – att få fler kunder online utan tunga byråarvoden.
                  Genom att kombinera modern webbutveckling med{' '}
                  <strong>SEO med AI</strong> bygger vi snabba hemsidor som rankar både på
                  Google och i AI-sök (ChatGPT, Gemini och Perplexity).
                </p>

                <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                  <li className="flex items-start gap-3 rounded-xl border border-border/50 bg-background/60 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600 dark:text-orange-400" />
                    <div className="text-sm">
                      <strong className="block font-semibold text-foreground">
                        Prisvärd SEO utan mellanhänder
                      </strong>
                      <span className="text-muted-foreground">
                        AI-effektiva arbetsflöden sänker timkostnaden och ger tydlig avkastning
                        från dag ett.
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl border border-border/50 bg-background/60 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600 dark:text-orange-400" />
                    <div className="text-sm">
                      <strong className="block font-semibold text-foreground">
                        Lokal SEO i Borås &amp; Sandared
                      </strong>
                      <span className="text-muted-foreground">
                        Riktad sökmotoroptimering som fångar köpklara kunder i ditt
                        närområde.
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3 rounded-xl border border-border/50 bg-background/60 p-4">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600 dark:text-orange-400" />
                    <div className="text-sm">
                      <strong className="block font-semibold text-foreground">
                        Snabb hemsida byggd för konvertering
                      </strong>
                      <span className="text-muted-foreground">
                        Tekniskt optimerad kod med strukturerad data som både Google och
                        AI-modeller förstår.
                      </span>
                    </div>
                  </li>
                </ul>
              </article>
            </Reveal>
          </div>
        </section>

        <Services />

        {/* Tydliga priser från components/sections/Pricing.tsx */}
        <Pricing locale="sv" ctaHrefBase="/" />

        {/* Case */}
        <section id="case" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                Exempel
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Ahlgrens Husbilar
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Ahlgrens säljer husbilar och husvagnar. Vi har utvecklat deras webbplats med ett
                anpassat WordPress-tema, en importfunktion som hämtar fordon från Bytbil
                automatiskt, och sökoptimerade tjänstesidor, bland annat för husbils- och
                husvagnsverkstad.
              </p>
              <p className="mt-4 text-muted-foreground">
                Målet var detsamma som för alla våra kunder: att rätt besökare hittar sidan på
                Google och lätt tar kontakt.
              </p>
            </Reveal>
          </div>
        </section>

        <About
          id="om-mig"
          eyebrow="Om mig"
          title={
            <>
              Utvecklaren bakom <GradientText>ArboWeb</GradientText>
            </>
          }
          paragraphs={[
            'Jag heter Amina Abah och är fullstack-utvecklare i Borås. Jag har arbetat med webbplatser och webbappar i ungefär fem år och driver ArboWeb som en del av ARBO AB.',
            'Innan jag gick över till mjukvara var jag utbildad lärare i engelska, och därför förklarar jag tekniska saker på ett enkelt sätt. Jag har sedan läst en master i Information Technology and Learning vid Göteborgs universitet, med fokus på AI-säkerhet, människocentrerad design och dataskydd.',
            'När du anlitar ArboWeb pratar du direkt med den som bygger din sajt.',
          ]}
          facts={[
            'Fullstack-utvecklare, ca 5 år',
            'Baserad i Borås',
            'Master i Information Technology and Learning, Göteborgs universitet',
            'Kundarbete för Ahlgrens Husbilar',
          ]}
          photoAlt="Amina Abah, fullstack-utvecklare och grundare av ArboWeb"
          role="Grundare och utvecklare, ArboWeb"
        />

        <Process />

        <FAQ
          eyebrow="Vanliga frågor"
          title={
            <>
              Frågor om hemsida och SEO, <GradientText>besvarade</GradientText>
            </>
          }
          items={boraFaqs}
        />

        {/* Kontakt */}
        <section id="kontakt" className="relative overflow-hidden py-24 sm:py-32">
          <div className="absolute inset-0 bg-mesh-warm" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Begär en <GradientText>kostnadsfri SEO-analys</GradientText>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Berätta kort vad du vill uppnå så hör vi av oss.
              </p>
            </Reveal>
            <Reveal className="mt-12" delay={0.1}>
              {/* translate="no" stops browser auto-translate from rewriting the form's DOM,
                  which is what triggers the removeChild error on submit */}
              <div translate="no">
                <Suspense fallback={null}>
                  <GetStartedForm source="homepage-sv" defaultPlan="audit" />
                </Suspense>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}