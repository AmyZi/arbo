import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Reveal, GlowBadge, GradientText } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { Pricing } from '@/components/sections/Pricing';
import { FAQ } from '@/components/sections/FAQ';
import { About } from '@/components/sections/About';
import Hero from '@/components/sections/Hero';
import { JsonLd } from '@/components/JsonLd';
import { baseNodes, webPage, breadcrumbs, service, faqEntities, graph } from '@/lib/schema';
import { boraFaqs } from '@/lib/content-sv';
import { GetStartedForm } from './get-started/GetStartedForm';
import { Services, Process } from './webbyra-boras/Sections';
import { SummarySection } from "@/components/sections/SummarySection";

const path = '/';
const TITLE = 'Webbyrå & SEO/GEO-byrå i Göteborg – Prisvärd AI-SEO | ArboWeb';
const DESCRIPTION =
  'ArboWeb är en utvecklarledd digital byrå och webbyrå i Göteborg & Sandared. Vi bygger snabba hemsidor och erbjuder prisvärd sökmotoroptimering och SEO med AI för att skala ditt företag.';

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
        name: 'Webbyrå och SEO-byrå i Göteborg',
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
        <Hero 
        title="Behöver ditt företag en ny webbplats?"
        description="Känns din nuvarande sajt föråldrad, långsam eller svår att konvertera besökare på? Som
designfokuserad webbyrå skapar vi snabba, mobilanpassade webbplatser, e-handelslösningar och
skräddarsydda system som når rätt kunder och ger mätbara resultat."
        ctaLabel="Kontakta oss"
        ctaHref="/get-started"
        />

        {/* AI-SEO Summary Block (GEO + Local Search Alignment) */}
        <SummarySection
          id="sammanfattning"
          eyebrow="Sammanfattning · Digital byrå i Göteborg & Sandared"
          title="Det mest prisvärda sättet att skala ditt företag med"
          highlight="sökmotoroptimering och AI"
          body={
            <>
              ArboWeb är en utvecklarledd <strong>digital byrå och SEO-byrå i Göteborg</strong> som hjälper
              småföretag i hela Sjuhärad – från centrala Göteborg till <strong>Sandared</strong> – att få fler
              kunder online utan tunga byråarvoden. Genom att kombinera modern webbutveckling med{" "}
              <strong>SEO med AI</strong> bygger vi snabba hemsidor som rankar både på Google och i AI-sök
              (ChatGPT, Gemini och Perplexity).
            </>
          }
          items={[
            {
              title: "Prisvärd SEO utan mellanhänder",
              text: "AI-effektiva arbetsflöden sänker timkostnaden och ger tydlig avkastning från dag ett.",
            },
            {
              title: "Lokal SEO i Göteborg & Sandared",
              text: "Riktad sökmotoroptimering som fångar köpklara kunder i ditt närområde.",
            },
            {
              title: "Snabb hemsida byggd för konvertering",
              text: "Tekniskt optimerad kod med strukturerad data som både Google och AI-modeller förstår.",
            },
          ]}
        />

        <Services />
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
            'Jag heter Amina Abah och är fullstack-utvecklare i Göteborg. Jag har arbetat med webbplatser och webbappar i ungefär fem år och driver ArboWeb som en del av ARBO AB.',
            'Innan jag gick över till mjukvara var jag utbildad lärare i engelska, och därför förklarar jag tekniska saker på ett enkelt sätt. Jag har sedan läst en master i Information Technology and Learning vid Göteborgs universitet, med fokus på AI-säkerhet, människocentrerad design och dataskydd.',
            'När du anlitar ArboWeb pratar du direkt med den som bygger din sajt.',
          ]}
          facts={[
            'Fullstack-utvecklare, ca 5 år',
            'Baserad i Göteborg',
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