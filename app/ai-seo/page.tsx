import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SummarySection } from "@/components/sections/SummarySection";
import {Workflow} from "@/components/sections/Workflow";

import { JsonLd } from "@/components/JsonLd";
import { SwedishLeadForm } from "@/components/SwedishLeadForm";

export const metadata: Metadata = {
  title: "AI-SEO & GEO-konsult – Syns på Google & i ChatGPT | ArboWeb",
  description:
    "Fler kunder frågar ChatGPT, Perplexity och Googles AI-översikter innan de väljer leverantör. Vi optimerar din webbplats, tekniska SEO och strukturerade data så att både Google och AI rekommenderar ditt företag.",
  alternates: {
    canonical: "https://www.arboweb.com/ai-seo",
  },
};

const heroContent = {
  title: "Syns på Google. Bli rekommenderad av AI.",
  description:
    "Fler kunder frågar ChatGPT, Perplexity och Googles AI-översikter innan de väljer leverantör. Vi optimerar din webbplats, strukturerade data och ditt innehåll så att både sökmotorer och AI-modeller lyfter fram ditt företag – och mäter exakt vad kunderna söker efter.",
  ctaLabel: "Begär kostnadsfri SEO- & GEO-analys",
  ctaHref: "#kontakt",
};

const summaryContent = {
  eyebrow: "AI-SEO & GEO",
  title: "Byggt för att ranka på Google och",
  highlight: "rekommenderas av AI",
  body: "Till skillnad från traditionella byråer som bara producerar text får du här teknisk arkitektur, strukturerad data och sökoptimerat innehåll byggt direkt av en webbutvecklare – utformat för att både Google och AI-sökmotorer ska förstå, citera och rekommendera din verksamhet.",
  items: [
    {
      title: "AI- & GEO-optimering",
      text: "Strukturera dina tjänster och din expertis så att ChatGPT, Perplexity, Gemini och Google AI Overviews rekommenderar ditt företag.",
    },
    {
      title: "Schema & Strukturerad Data",
      text: "Skräddarsydd JSON-LD-kod som gör din webbplats maskinläsbar så att sökmotorer och språkmodeller förstår exakt vad du erbjuder.",
    },
    {
      title: "Teknisk SEO & Spårning",
      text: "Snabb laddtid, ren semantisk kod och tydlig uppföljning i Google Search Console på vad dina kunder faktiskt söker efter.",
    },
  ],
};

const aiSeoStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.arboweb.com/ai-seo#webpage",
      url: "https://www.arboweb.com/ai-seo",
      name: "AI-SEO & GEO-konsult – Syns på Google & i ChatGPT | ArboWeb",
      description:
        "Teknisk SEO, Generative Engine Optimization (GEO) och strukturerad data för företag som vill synas i både Google och AI-sökmotorer som ChatGPT och Perplexity.",
      inLanguage: "sv",
      isPartOf: {
        "@id": "https://www.arboweb.com/#website",
      },
      about: {
        "@id": "https://www.arboweb.com/ai-seo#service",
      },
      breadcrumb: {
        "@id": "https://www.arboweb.com/ai-seo#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.arboweb.com/ai-seo#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Hem",
          item: "https://www.arboweb.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "AI-SEO & GEO",
          item: "https://www.arboweb.com/ai-seo",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.arboweb.com/ai-seo#service",
      name: "AI-SEO & Generative Engine Optimization (GEO)",
      alternateName: ["GEO-optimering", "AI-sökoptimering", "Teknisk SEO"],
      serviceType: "Search Engine Optimization & Generative Engine Optimization",
      description:
        "Skräddarsydd teknisk SEO, JSON-LD strukturerad data, Core Web Vitals-optimering och GEO-strategi som gör att företag rankar på Google och rekommenderas av AI-modeller som ChatGPT, Perplexity och Google AI Overviews.",
      url: "https://www.arboweb.com/ai-seo",
      provider: {
        "@type": "ProfessionalService",
        "@id": "https://www.arboweb.com/#organization",
        name: "ArboWeb",
        url: "https://www.arboweb.com",
      },
      areaServed: {
        "@type": "Country",
        name: "Sweden",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "AI-SEO & GEO-tjänster",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "AI- & GEO-optimering (Generative Engine Optimization)",
              description:
                "Optimering av webbplatsens innehåll, entiteter och struktur för synlighet i ChatGPT, Perplexity, Gemini och Google AI Overviews.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Avancerad Schema & Strukturerad Data (JSON-LD)",
              description:
                "Implementering av maskinläsbar JSON-LD-kod som hjälper sökmotorer och språkmodeller att förstå tjänster, organisation och vanliga frågor.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Teknisk SEO & Core Web Vitals",
              description:
                "Prestandaoptimering, ren semantisk HTML-struktur, indexeringskontroll och sökords- och AI-promptanalys.",
            },
          },
        ],
      },
    },
  ],
};

export default function AiSeoPage() {
  return (
    <>
      <JsonLd data={aiSeoStructuredData} />
      <Hero {...heroContent} />
      <SummarySection id="Workflow" {...summaryContent} />

      {/* Ready to get started? Form Section */}
      <section
        id="kontakt"
        aria-labelledby="kontakt-heading"
        className="relative py-16 sm:py-24"
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:p-10 lg:grid-cols-12 lg:items-start">
            {/* Left column: Value prop & trust bullets */}
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
                KOSTNADSFRI ANALYS
              </span>
              <h2
                id="kontakt-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Redo att komma igång?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Fyll i dina uppgifter och din webbadress så gör vi en kostnadsfri genomgång av hur ditt företag syns på Google och i AI-sökmotorer idag – inklusive konkreta åtgärdsförslag.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Direktkontakt med webbutvecklare & SEO-specialist</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Genomgång av teknik, schema & AI-synlighet</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Svar och åtgärdsplan inom 24 timmar – helt utan bindningstid</span>
                </li>
              </ul>
            </div>

            {/* Right column: Lead Form */}
            <div className="lg:col-span-7">
              <SwedishLeadForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}