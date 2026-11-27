import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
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
const TITLE = 'Webbyrå i Borås – hemsidor som syns på Google | ArboWeb';
const DESCRIPTION =
  'ArboWeb är en utvecklarledd webbyrå i Borås. Vi bygger snabba hemsidor och jobbar med SEO för småföretag. Begär en kostnadsfri SEO-analys.';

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
        name: 'Webbyrå i Borås',
        serviceType: 'Webbutveckling och SEO',
        description: DESCRIPTION,
        audience: 'Småföretag',
      }),
      areaServed: [
        { '@type': 'City', name: 'Borås' },
        { '@type': 'City', name: 'Sandared' },
        { '@type': 'City', name: 'Dalsjöfors' },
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
                Utvecklarledd webbyrå i Borås
              </GlowBadge>
              <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tighter text-foreground sm:text-5xl">
                Webbyrå i Borås som bygger hemsidor{' '}
                <GradientText>som syns på Google.</GradientText>
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Du pratar direkt med den som bygger din sajt, och vi mäter
                resultatet i riktiga sökdata. Börja med en kostnadsfri SEO-analys.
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