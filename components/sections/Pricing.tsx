'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Loader2 } from 'lucide-react';
import { Reveal, Stagger, fadeInUp, GradientText } from '@/components/motion/Reveal';
import { formatCurrencyAmount, type LocalPrice } from '@/lib/geo-pricing';

type PricingProps = {
  locale?: 'en' | 'sv';
  ctaHrefBase?: string;
};

const content = {
  en: {
    sectionId: 'pricing',
    eyebrow: 'Pricing',
    headingPrefix: 'Pricing that scales with',
    headingHighlight: 'your usage',
    subtitle: 'Start free. Pay only when you ship to production. No surprises.',
    popularBadge: 'Most Popular',
    checkingLocal: 'Checking local pricing...',
    tiers: [
      {
        name: 'Audit & Strategy',
        planId: 'audit',
        price: '$0',
        cadence: 'completely free',
        description:
          'Evaluate your current website performance and uncover hidden growth opportunities.',
        features: [
          'Full Website & Technical SEO Audit',
          '1-on-1 Development & Strategy Session (30 mins)',
          'Customer Acquisition Roadmap',
          'Core Web Vitals & Speed Score Analysis',
          'Actionable UX & Lead Capture Recommendations',
        ],
        cta: 'Request Free Audit',
        highlighted: false,
      },
      {
        name: 'Rank & Track',
        planId: 'rank',
        price: '$299',
        cadence: 'month ($299/mo billed annually)',
        description:
          'Track your keyword rankings, capture more leads, and systematically outrank local competitors.',
        features: [
          'Everything in Audit & Strategy, plus:',
          'Real-Time Keyword & Rank Tracking (Up to 100 keywords)',
          'Automated Local SEO & Google Business Sync',
          'Competitor SEO & Traffic Intelligence',
          'Monthly On-Page SEO Recommendations',
          'Weekly Customer Conversion & Lead Reports',
          'Priority Email & Support',
        ],
        cta: 'Start Ranking Now',
        highlighted: true,
      },
      {
        name: 'Custom Build & Scale',
        planId: 'custom',
        price: 'Custom',
        cadence: 'talk to us',
        description:
          'A bespoke, high-performance website engine built from the ground up to dominate your niche SEO.',
        features: [
          'Everything in Rank & Track, plus:',
          'Custom Next.js Site Built Around Your Niche SEO',
          'End-to-End Content Strategy & Execution',
          'Custom Lead Capture Funnels & CRM Integration',
          'Done-For-You Schema & Advanced Technical SEO',
          'Dedicated SEO Strategist & Priority SLA Support',
        ],
        cta: 'Book Growth Call',
        highlighted: false,
      },
    ],
  },
  sv: {
    sectionId: 'priser',
    eyebrow: 'Priser',
    headingPrefix: 'Tydliga priser som växer med',
    headingHighlight: 'ditt företag',
    subtitle:
      'Börja kostnadsfritt. Alla priser är exklusive moms – inga dolda avgifter eller överraskningar.',
    popularBadge: 'Mest populär',
    checkingLocal: 'Kontrollerar lokal valuta...',
    tiers: [
      {
        name: 'Kostnadsfri SEO-analys',
        planId: 'audit',
        price: '0 kr',
        cadence: 'helt kostnadsfritt',
        description:
          'Vi går igenom din nuvarande webbplats och hittar konkreta möjligheter att växa på Google.',
        features: [
          'Komplett teknisk SEO- och webbplatsgenomgång',
          'Personligt strategisamtal med utvecklare (30 min)',
          'Konkret handlingsplan för fler lokala kunder',
          'Analys av laddningstid och Core Web Vitals',
          'Förbättringsförslag för UX och konvertering',
        ],
        cta: 'Begär kostnadsfri analys',
        highlighted: false,
      },
      {
        name: 'Rank & Track (Löpande SEO)',
        planId: 'rank',
        price: '2 990 kr',
        cadence: 'mån (exkl. moms)',
        description:
          'Följ dina sökpositioner, fånga fler leads och klättra förbi dina lokala konkurrenter i Göteborg.',
        features: [
          'Allt i Kostnadsfri SEO-analys, plus:',
          'Spårning av sökord i realtid (upp till 100 sökord)',
          'Lokal SEO & optimering av Google Företagsprofil',
          'Konkurrent- och trafikanalys',
          'Månatliga on-page SEO-optimeringar',
          'Veckovisa rapporter över leads och konverteringar',
          'Prioriterad support direkt med utvecklare',
        ],
        cta: 'Börja klättra på Google',
        highlighted: true,
      },
      {
        name: 'Skräddarsydd webbplats',
        planId: 'custom',
        price: 'Offert',
        cadence: 'fast pris efter genomgång',
        description:
          'En snabb, skräddarsydd hemsida byggd från grunden för att dominera din nisch på Google.',
        features: [
          'Allt i Rank & Track, plus:',
          'Skräddarsydd Next.js- eller WordPress-webbplats',
          'Innehållsstrategi och SEO-optimerade landningssidor',
          'Bokningsflöden och CRM-integrationer',
          'Strukturerad data (Schema) och teknisk SEO',
          'Dedikerad utvecklare och prioriterad support',
        ],
        cta: 'Boka genomgång',
        highlighted: false,
      },
    ],
  },
} as const;

export function Pricing({ locale = 'en', ctaHrefBase = '/get-started' }: PricingProps) {
  const [localPrice, setLocalPrice] = useState<LocalPrice | null>(null);
  const t = content[locale];
  const isSwedish = locale === 'sv';

  useEffect(() => {
    // Swedish locale already uses fixed SEK pricing; skip geo-lookup
    if (isSwedish) return;

    let cancelled = false;
    fetch('/api/geo-price')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: LocalPrice | null) => {
        if (!cancelled && data) setLocalPrice(data);
      })
      .catch(() => {
        // Silent fail — tiers just show standard USD pricing.
      });
    return () => {
      cancelled = true;
    };
  }, [isSwedish]);

  return (
    <section id={t.sectionId} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
            {t.eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t.headingPrefix} <GradientText>{t.headingHighlight}</GradientText>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.subtitle}</p>
        </Reveal>

        <Stagger className="mt-16 grid gap-6 lg:grid-cols-3">
          {t.tiers.map((tier) => {
            const isRankTier = tier.planId === 'rank';
            const isAuditTier = tier.planId === 'audit';
            const hasLocalCurrency = !isSwedish && localPrice && !localPrice.isUS;

            let displayPrice: string = tier.price;
            let displayCadence: string = tier.cadence;

            if (isRankTier && hasLocalCurrency) {
              displayPrice = localPrice!.formatted;
              displayCadence = `month, est. in ${localPrice!.currency}`;
            } else if (isAuditTier && hasLocalCurrency) {
              displayPrice = formatCurrencyAmount(localPrice!.currency, 0);
            }

            return (
              <motion.div
                key={tier.name}
                variants={fadeInUp}
                whileHover={{ y: -6 }}
                className={`relative flex flex-col rounded-3xl border p-7 transition-shadow ${
                  tier.highlighted
                    ? 'border-orange-500/50 bg-gradient-to-b from-orange-500/5 to-background shadow-2xl shadow-orange-500/10'
                    : 'border-slate-200/60 bg-card shadow-sm hover:shadow-xl dark:border-white/10'
                }`}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-warm px-3 py-1 text-xs font-semibold text-white shadow-lg">
                    {t.popularBadge}
                  </span>
                )}
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {tier.name}
                </h3>
                <div className="mt-3 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-foreground">
                    {displayPrice}
                  </span>
                  <span className="text-sm text-muted-foreground">/ {displayCadence}</span>
                </div>
                {!isSwedish && (isRankTier || isAuditTier) && !localPrice && (
                  <span className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <Loader2 className="h-3 w-3 animate-spin" />
                    {t.checkingLocal}
                  </span>
                )}
                {isRankTier && hasLocalCurrency && (
                  <span className="mt-1 text-xs text-muted-foreground">
                    Estimated from $299 USD — final price confirmed after consultation.
                  </span>
                )}
                <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>

                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                      <span className="text-foreground">{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`${ctaHrefBase}?plan=${tier.planId}${ctaHrefBase === '/' ? '#kontakt' : ''}`}
                  className={`group mt-7 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl text-sm font-semibold transition ${
                    tier.highlighted
                      ? 'bg-gradient-warm text-white shadow-lg shadow-orange-500/25 hover:brightness-105'
                      : 'border border-input bg-background text-foreground hover:bg-muted'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
              </motion.div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}