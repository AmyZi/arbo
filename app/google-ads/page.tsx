import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { SummarySection } from "@/components/sections/SummarySection";
import { JsonLd } from "@/components/JsonLd";
import { SwedishLeadForm } from "@/components/SwedishLeadForm";

export const metadata: Metadata = {
  title: "Google Ads-konsult för företag – Fler leads & bättre ROAS | ArboWeb",
  description:
    "Behöver du hjälp med Google Ads-annonsering som faktiskt ger kunder? Vi sätter upp lönsamma sökkampanjer, konverteringsspårning och snabba landningssidor utan onödiga klickkostnader.",
  alternates: {
    canonical: "https://www.arboweb.com/google-ads",
  },
};

const heroContent = {
  title: "Sluta betala för fel klick. Få fler kunder via Google Ads.",
  description:
    "Som Google Ads-konsult och webbutvecklare hjälper vi små och medelstora företag i Sverige att sätta upp träffsäkra sökkampanjer, korrekt konverteringsspårning och snabba landningssidor som omvandlar klick till affärer.",
  ctaLabel: "Begär kostnadsfri Google Ads-genomgång",
  ctaHref: "#kontakt",
};

const summaryContent = {
  id: "google-ads-oversikt",
  eyebrow: "GOOGLE ADS & KONVERTERING",
  title: "Träffsäker sökannonsering kombinerat med",
  highlight: "snabba landningssidor",
  body: "Många företag lägger pengar på breda kampanjer utan negativ sökordslista eller fungerande spårning. Vi bygger hela kedjan – från köpstarka sökord och annonstexter till teknisk Google Tag-spårning och konverteringsoptimerade landningssidor.",
  items: [
    {
      title: "Köpstarka Sökkampanjer",
      text: "Vi riktar din budget mot högintentionssökningar (Search) och filtrerar bort dyra, irrelevanta klick med skräddarsydda negativa sökord.",
    },
    {
      title: "Korrekt Konverteringsspårning",
      text: "Teknisk installation av Google Tag, Consent Mode v2 och spårning på formulär och samtal så att algoritmen optimerar för riktiga leads.",
    },
    {
      title: "Landningssidor Som Konverterar",
      text: "Snabbladdade, tydliga landningssidor byggda i modern kod som höjer ditt kvalitetsresultat (Quality Score) och sänker din klickkostnad.",
    },
  ],
};

const googleAdsStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.arboweb.com/google-ads#webpage",
      url: "https://www.arboweb.com/google-ads",
      name: "Google Ads-konsult för företag – Fler leads & bättre ROAS | ArboWeb",
      description:
        "Hjälp med Google Ads-annonsering, kampanjuppsättning, konverteringsspårning och landningssidor för företag i Sverige.",
      inLanguage: "sv",
      isPartOf: {
        "@id": "https://www.arboweb.com/#website",
      },
      about: {
        "@id": "https://www.arboweb.com/google-ads#service",
      },
      breadcrumb: {
        "@id": "https://www.arboweb.com/google-ads#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.arboweb.com/google-ads#breadcrumb",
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
          name: "Google Ads-konsult",
          item: "https://www.arboweb.com/google-ads",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://www.arboweb.com/google-ads#service",
      name: "Google Ads-konsult & Konverteringsoptimering",
      alternateName: [
        "Google Ads specialist",
        "Hjälp med Google Ads",
        "SEM-konsult Sverige",
      ],
      serviceType: "Search Engine Marketing & Pay-Per-Click Advertising Management",
      description:
        "Uppsättning och optimering av lönsamma Google Ads-sökkampanjer, negativa sökord, Google Tag-konverteringsspårning, Consent Mode v2 och snabba landningssidor för svenska företag.",
      url: "https://www.arboweb.com/google-ads",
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
        name: "Google Ads-tjänster",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Uppsättning & Optimering av Google Ads Sökkampanjer",
              description:
                "Sökordsanalys med fokus på köpintention, annonsgrupper, säljande annonstexter och löpande negativ sökordsoptimering.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Teknisk Konverteringsspårning & Consent Mode v2",
              description:
                "Installation av Google Tag (gtag.js) och spårning av leads och telefonsamtal anpassad för svensk och europeisk GDPR.",
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Konverteringsoptimerade Landningssidor",
              description:
                "Skräddarsydda, snabba landningssidor som förbättrar Quality Score, sänker CPC och ökar andelen besökare som tar kontakt.",
            },
          },
        ],
      },
    },
  ],
};

export default function GoogleAdsPage() {
  return (
    <>
      <JsonLd data={googleAdsStructuredData} />
      <Hero {...heroContent} />
      <SummarySection {...summaryContent} />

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
                KOSTNADSFRI ANNONSANALYS
              </span>
              <h2
                id="kontakt-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
              >
                Redo att få ut mer av din annonsbudget?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                Oavsett om du vill starta ditt första Google Ads-konto eller minska onödiga klickkostnader i ett befintligt konto går vi igenom ditt upplägg och visar exakt var dina bästa affärsmöjligheter finns.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Full transparens – du äger alltid ditt eget Google Ads-konto</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Teknisk spårning & landningssida från samma utvecklare</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  <span>Kostnadsfri genomgång och förslag inom 24 timmar</span>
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