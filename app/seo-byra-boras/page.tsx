import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { ArrowRight, BarChart3, FileText, Gauge, MapPin, Sparkles } from 'lucide-react';
import { Reveal, GlowBadge, GradientText } from '@/components/motion/Reveal';
import { Button } from '@/components/ui/button';
import { Pricing } from '@/components/sections/Pricing';
import { FAQ } from '@/components/sections/FAQ';
import { About } from '@/components/sections/About';
import { JsonLd } from '@/components/JsonLd';
import { baseNodes, webPage, breadcrumbs, service, faqEntities, graph } from '@/lib/schema';
import { GetStartedForm } from '../get-started/GetStartedForm';

const path = '/seo-byra-boras';
const TITLE = 'SEO-byrå i Borås för företag | Lokal SEO – ArboWeb';
const DESCRIPTION =
  'SEO byrå i Borås med utvecklare i teamet. Lokal SEO, sökmotoroptimering och teknisk SEO för företag i Borås, Sandared, Dalsjöfors och Viskafors. Begär en kostnadsfri SEO-analys.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'seo borås',
    'seo byrå borås',
    'lokal seo borås',
    'sökmotoroptimering borås',
    'seo konsult borås',
  ],
  alternates: {
    canonical: path,
    languages: {
      'sv-SE': path,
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
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
  },
};

const seoFaqs = [
  {
    question: 'Vad kostar lokal SEO i Borås?',
    answer:
      'Det beror på hur mycket som behöver göras. Vi börjar alltid med en kostnadsfri SEO-analys (0 kr) som visar vad som hindrar dig från att synas. Därefter kan du välja löpande SEO eller ett enskilt projekt. Aktuella priser och om de är inklusive eller exklusive moms står i prisavsnittet ovan.',
  },
  {
    question: 'Hur lång tid tar det att ranka på Google?',
    answer:
      'Tekniska förbättringar och en korrekt Google-företagsprofil kan ge effekt inom några veckor, men stabila resultat för sökningar som "seo borås" tar oftast flera månader. Det beror på konkurrensen, sidans nuläge och hur mycket innehåll som behövs. Vi lovar inga placeringar, men vi mäter utvecklingen i Search Console så att du ser vad som händer.',
  },
  {
    question: 'Vad ingår i en kostnadsfri SEO-analys?',
    answer:
      'Vi går igenom sidans tekniska status och hastighet, hur sidan syns i dag på relevanta sökord, din lokala synlighet och de viktigaste förbättringarna i prioritetsordning. Du får en kort åtgärdsplan, och du är inte förpliktigad att köpa något.',
  },
  {
    question: 'Jobbar ni med företag i hela Sjuhärad?',
    answer:
      'Ja. Vi är baserade i Borås och hjälper företag i Borås, Sandared, Dalsjöfors och Viskafors, samt i övriga Sjuhärad och Västra Götaland. SEO fungerar på distans, så vi kan även arbeta med företag i resten av Sverige.',
  },
  {
    question: 'Vad är skillnaden mellan SEO och lokal SEO?',
    answer:
      'SEO handlar om att synas i sökresultaten generellt. Lokal SEO fokuserar på sökningar där personen vill hitta något nära sig, till exempel "seo konsult borås" eller "hjälp med hemsida Borås". Det handlar om Google-företagsprofil, lokala sökord, omdömen och att sidan tydligt visar var du verkar.',
  },
  {
    question: 'Behöver jag en ny hemsida för att få bättre SEO?',
    answer:
      'Inte alltid. Ofta går det att förbättra den befintliga sidan med bättre struktur, innehåll, hastighet och strukturerad data. Om sidan är byggd på ett sätt som begränsar dig berättar vi det i analysen och visar vad som är rimligast att göra.',
  },
];

const deliverables = [
  {
    icon: Gauge,
    title: 'Teknisk SEO och Core Web Vitals',
    text: 'Grunden. Vi rättar indexering, sitemap, canonical-adresser, felaktiga länkar och laddtider, så att Google kan läsa sidan och besökarna inte lämnar den.',
  },
  {
    icon: MapPin,
    title: 'Lokal SEO och Google-företagsprofil',
    text: 'Så att du syns när någon i Borås, Sandared, Dalsjöfors eller Viskafors söker efter det du erbjuder. Vi sätter upp och optimerar din profil och dina lokala signaler.',
  },
  {
    icon: FileText,
    title: 'On-page och innehållsstruktur',
    text: 'Rubriker, titlar, texter och intern länkning som matchar hur dina kunder faktiskt söker, med en tydlig sida per tjänst.',
  },
  {
    icon: BarChart3,
    title: 'Schema och uppföljning i Search Console',
    text: 'Strukturerad data som hjälper Google förstå ditt företag, och uppföljning i verkliga sökdata så att du ser vilka sökningar som ger besök.',
  },
];

const steps = [
  { n: '1', title: 'Analys', text: 'Vi går igenom sidan, sökdatan och konkurrenterna.' },
  { n: '2', title: 'Åtgärdsplan', text: 'Du får en prioriterad lista över vad som ger mest effekt först.' },
  { n: '3', title: 'Optimering och schema', text: 'Vi genomför förbättringarna och lägger in strukturerad data.' },
  { n: '4', title: 'Uppföljning', text: 'Vi följer upp i Search Console och justerar utifrån resultatet.' },
];

const readMore = [
  {
    href: '/blog/best-website-builder-for-small-business-why-custom-outperforms-diy',
    title: 'Vilken hemsidebyggare passar småföretag?',
    text: 'Varför en skräddarsydd sida ofta slår gör-det-själv-verktyg när det gäller SEO och hastighet.',
  },
  {
    href: '/#case',
    title: 'Kundexempel: Ahlgrens Husbilar',
    text: 'WordPress-tema, automatisk fordonsimport från Bytbil och sökoptimerade tjänstesidor.',
  },
];

export default function SeoByraBorasPage() {
  const data = graph([
    ...baseNodes(),
    webPage({
      path,
      name: TITLE,
      description: DESCRIPTION,
      lang: 'sv-SE',
      type: 'FAQPage',
      hasBreadcrumb: true,
      mainEntity: faqEntities(seoFaqs.map((f) => ({ q: f.question, a: f.answer }))),
    }),
    breadcrumbs(path, [
      { name: 'Hem', path: '/' },
      { name: 'SEO-byrå i Borås', path },
    ]),
    {
      ...service({
        path,
        name: 'SEO-byrå i Borås',
        serviceType: 'Sökmotoroptimering och lokal SEO',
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
        {/* 1. Hero */}
        <section className="relative overflow-hidden py-20 sm:py-28">
          <div className="absolute inset-0 bg-mesh-warm" />
          <div className="absolute inset-0 bg-grid mask-fade-b opacity-40" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
            <Reveal>
              <GlowBadge>
                <Sparkles className="h-3.5 w-3.5" />
                Lokal SEO och sökmotoroptimering i Borås
              </GlowBadge>
              <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tighter text-foreground sm:text-5xl">
                SEO-byrå i Borås för företag: <GradientText>bli synlig när kunder söker</GradientText>
                {' '}– se till att de hittar dig
              </h1>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Ditt företag bör vara optimerat för att locka köpklara kunder. Som SEO byrå i Borås
                hjälper vi dig att synas när någon söker efter det du säljer, och vi mäter
                resultatet i riktiga sökdata.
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
              <p className="mt-4 text-sm text-muted-foreground">
                Behöver du även en ny webbplats?{' '}
                <Link href="/webbyra-boras" className="font-medium text-orange-700 underline underline-offset-4 dark:text-orange-300">
                  Läs om vår webbyrå i Borås
                </Link>
                .
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              {/* Illustration of the page's own Google result */}
              <div className="serp-card" aria-hidden="true">
                <p className="serp-url">arboweb.com › seo-byra-boras</p>
                <p className="serp-title">{TITLE}</p>
                <p className="serp-desc">{DESCRIPTION}</p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 2. Problem / köpintention */}
        <section id="varfor-seo" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                En hemsida räcker inte om konkurrenten <GradientText>hittas först</GradientText>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Den som söker &quot;seo borås&quot;, &quot;seo konsult borås&quot; eller efter en
                tjänst i Sandared, Dalsjöfors och Viskafors är ofta redo att köpa. Hamnar du inte
                bland de första träffarna väljer de företaget som gör det.
              </p>
              <p className="mt-4 text-muted-foreground">
                En passiv hemsida finns bara. Med lokal SEO i Borås fångar du i stället upp
                efterfrågan som redan finns, i stunden då kunden letar. Det är skillnaden mellan
                att ha en sida och att få förfrågningar via den.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 3. Leverans */}
        <section id="tjanster" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Sökmotoroptimering i Borås, <GradientText>från grund till tillväxt</GradientText>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Vi bygger i den ordning som ger bäst effekt: först tekniken, sedan det lokala,
                innehållet och uppföljningen.
              </p>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {deliverables.map((d, i) => (
                <Reveal key={d.title} delay={0.05 * i}>
                  <div className="h-full rounded-2xl border border-border bg-card p-6">
                    <d.icon className="h-6 w-6 text-orange-600 dark:text-orange-400" aria-hidden="true" />
                    <h3 className="mt-4 font-display text-xl font-bold text-foreground">{d.title}</h3>
                    <p className="mt-2 text-muted-foreground">{d.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Process, case och blogg */}
        <section id="process" className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Så arbetar vi <GradientText>steg för steg</GradientText>
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <Reveal key={s.n} delay={0.05 * i}>
                  <li className="h-full list-none rounded-2xl border border-border bg-card p-6">
                    <span className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                      Steg {s.n}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-foreground">{s.title}</h3>
                    <p className="mt-2 text-muted-foreground">{s.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>

            <Reveal className="mx-auto mt-16 max-w-3xl">
              <span className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                Exempel
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-foreground">
                Ahlgrens Husbilar
              </h3>
              <p className="mt-3 text-muted-foreground">
                För Ahlgrens Husbilar har vi utvecklat webbplatsen med ett anpassat WordPress-tema,
                en automatisk import av fordon från Bytbil och sökoptimerade tjänstesidor, bland
                annat för husbils- och husvagnsverkstad.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Läs mer från bloggen & kundexempel */}
        <section id="lasmer" className="relative py-16 sm:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Läs mer från bloggen &amp; kundexempel
              </h2>
            </Reveal>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {readMore.map((r, i) => (
                <Reveal key={r.href} delay={0.05 * i}>
                  <Link
                    href={r.href}
                    className="block h-full rounded-2xl border border-border bg-card p-5 transition hover:border-orange-500"
                  >
                    <h3 className="font-display text-lg font-bold text-foreground">{r.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
                  </Link>
                </Reveal>
              ))}
            </div>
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
            'Innan jag gick över till mjukvara var jag utbildad lärare i engelska, och därför förklarar jag SEO och teknik på ett enkelt sätt. Jag har sedan läst en master i Information Technology and Learning vid Göteborgs universitet.',
            'När du anlitar ArboWeb pratar du direkt med den som gör jobbet.',
          ]}
          facts={[
            'Fullstack-utvecklare, ca 5 år',
            'Baserad i Borås',
            'ARBO AB, Gånghestersvägen 129, 507 62 Borås',
            'Kundarbete för Ahlgrens Husbilar',
          ]}
          photoAlt="Amina Abah, fullstack-utvecklare och grundare av ArboWeb"
          role="Grundare och utvecklare, ArboWeb"
        />

        {/* 5. Priser */}
        <Pricing locale="sv" ctaHrefBase="/seo-byra-boras" />

        {/* 6. FAQ */}
        <FAQ
          eyebrow="Vanliga frågor"
          title={
            <>
              Frågor om SEO i Borås, <GradientText>besvarade</GradientText>
            </>
          }
          items={seoFaqs}
        />

        {/* 7. Kontakt */}
        <section id="kontakt" className="relative overflow-hidden py-24 sm:py-32">
          <div className="absolute inset-0 bg-mesh-warm" />
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal className="mx-auto max-w-2xl text-center">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Begär en <GradientText>kostnadsfri SEO-analys</GradientText>
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Dina kunder letar redan efter dig. Berätta kort vad du vill uppnå så hör vi av oss.
              </p>
            </Reveal>
            <Reveal className="mt-12" delay={0.1}>
              {/* translate="no" prevents browser auto-translate from breaking the form's DOM */}
              <div translate="no">
                <Suspense fallback={null}>
                  <GetStartedForm source="seo-byra-boras" defaultPlan="audit" />
                </Suspense>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}