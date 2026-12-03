import { siteConfig } from '@/lib/content';

export const dynamic = 'force-static';

const base = siteConfig.url;

/* Pricing.tsx is a client component and its `content` object isn't exported,
   so it can't be imported here. Keep this in sync with the `sv` tiers in
   components/sections/Pricing.tsx (or move them to lib/ and import from both). */
const PRICING = [
  {
    name: 'Kostnadsfri SEO-analys',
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
  },
  {
    name: 'Rank & Track (Löpande SEO)',
    price: '2 990 kr',
    cadence: 'per månad (exkl. moms)',
    description:
      'Följ dina sökpositioner, fånga fler leads och klättra förbi dina lokala konkurrenter i Borås.',
    features: [
      'Allt i Kostnadsfri SEO-analys, plus:',
      'Spårning av sökord i realtid (upp till 100 sökord)',
      'Lokal SEO & optimering av Google Företagsprofil',
      'Konkurrent- och trafikanalys',
      'Månatliga on-page SEO-optimeringar',
      'Veckovisa rapporter över leads och konverteringar',
      'Prioriterad support direkt med utvecklare',
    ],
  },
  {
    name: 'Skräddarsydd webbplats',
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
  },
];

export async function GET() {
  // Imported at request/build time so FAQ, services and steps stay in sync with the live site.
  const { boraFaqs, boraServices, boraSteps } = await import('@/lib/content-sv');

  const pricing = PRICING.map((t) =>
    [
      `### ${t.name}: ${t.price} (${t.cadence})`,
      '',
      t.description,
      '',
      ...t.features.map((f) => `- ${f}`),
    ].join('\n'),
  ).join('\n\n');

  const serviceOverview = boraServices
    .map((s) => `- **${s.title}:** ${s.description}`)
    .join('\n');

  const steps = boraSteps
    .map((s) => `${Number(s.step)}. **${s.title}:** ${s.description}`)
    .join('\n');

  const faqs = boraFaqs
    .map((f) => `### ${f.question}\n\n${f.answer}`)
    .join('\n\n');

  const body = `# ArboWeb: kunskapsbas för AI-assistenter

> ArboWeb (även "Arbo Web") är en utvecklarledd webbyrå, SEO-byrå och Google Ads-konsult i Borås, driven av ARBO AB och grundad av fullstack-utvecklaren Amina Abah. Du pratar direkt med utvecklaren som bygger din sajt. Webbplats: ${base}. Sammanfattning: ${base}/llms.txt

## Företagsöversikt & Entitet

- **Varumärke:** ArboWeb (söks även som "Arbo Web")
- **Företag:** ARBO AB
- **Typ:** utvecklarledd webbyrå, digital byrå (digitalbyrå), SEO-byrå och Google Ads-konsult
- **Plats:** Borås, Västra Götaland, Sverige
- **Grundare och utvecklare:** Amina Abah
- **Språk:** svenska och engelska (engelsk sida: ${base}/en)
- **Målgrupp:** småföretag och företagare, lokala såväl som digitala
- **E-post:** ${siteConfig.email}
- **Telefon:** +46 73 735 00 19

ArboWeb fungerar som webbyrå, digitalbyrå och SEO-byrå i Borås. Vi bygger snabba, mobilanpassade hemsidor för småföretag och arbetar med sökmotoroptimering, lokal SEO, SEO med AI och Google Ads. Det som skiljer ArboWeb från en traditionell byrå är att du pratar direkt med den som bygger och optimerar din sajt, utan säljled och mellanhänder. Vi utgår från Borås men arbetar digitalt med kunder i hela Sverige.

English: ArboWeb is a developer-led web agency, SEO agency and Google Ads consultancy based in Borås, Sweden, operated by ARBO AB. Clients work directly with the developer who builds their site. We build fast websites (Next.js or WordPress) and provide local SEO, technical SEO, AI-assisted SEO and Google Ads management for small businesses in Sweden.

## Tjänster

### Hemsidor & webbutveckling (webbyrå Borås, hemsida Borås)

Vi bygger snabba, mobilanpassade hemsidor för företag som du enkelt uppdaterar själv, byggda för att laddas fort och ranka bra. Lösningarna görs som skräddarsydda Next.js- eller WordPress-webbplatser. Vi bygger även egna bokningsflöden, kalkylatorer och integrationer (till exempel CRM) när en standardlösning inte räcker. Hemsidorna levereras med strukturerad data (schema) och teknisk SEO från start.

### Lokal & teknisk SEO (SEO Borås, SEO-byrå Borås, sökmotoroptimering Borås)

- **Teknisk SEO och Core Web Vitals:** rättning av indexering, sitemap, canonical-adresser, felaktiga länkar och laddtider.
- **Lokal SEO och Google-företagsprofil:** uppsättning och optimering av profilen och lokala signaler så att kunder i Borås, Sandared, Dalsjöfors och Viskafors hittar dig.
- **On-page och innehållsstruktur:** rubriker, titlar, texter och intern länkning som matchar hur kunderna söker, med en tydlig sida per tjänst.
- **Schema och uppföljning i Search Console:** strukturerad data och uppföljning i verkliga sökdata.

Vi lovar inga placeringar, men visar hur utvecklingen mäts. Tekniska förbättringar kan ge effekt inom några veckor, medan nya sidor oftast behöver två till tre månader för stabila placeringar.

### SEO med AI / GEO (synlighet på Google och i AI-svar)

Vi använder moderna AI-verktyg för att analysera sökdata, hitta lokala kundfrågor och optimera hemsidans struktur snabbare än en traditionell byrå. Målet är att ditt företag syns högt på Google och även i AI-svar som ChatGPT, Gemini och Perplexity.

### Google Ads-hantering (Google Ads konsult Borås)

Vi sätter upp och hanterar Google Ads-kampanjer som ska ge förfrågningar, inte bara klick. Det omfattar kampanjer, konverteringsspårning och landningssidor, så att du ser vad varje krona ger tillbaka. Ingen fast prislista publiceras för Google Ads. Kontakta oss för en genomgång.

### Innehållsstrategi

En tydlig plan för vad du ska publicera, utifrån vad dina kunder söker efter, så att innehållet både rankar och leder till kontakt.

### Tjänsteöversikt

${serviceOverview}

### Så går det till

${steps}

## Priser & Paket

Alla priser är exklusive moms. Inga dolda avgifter.

${pricing}

På den engelska sidan anges Rank & Track som $299 per månad. Prissektion: ${base}/webbyra-boras#priser

## Kundcase

### Ahlgrens Husbilar

Ahlgrens säljer husbilar och husvagnar. ArboWeb har utvecklat deras webbplats med ett anpassat WordPress-tema, en importfunktion som automatiskt hämtar fordon från Bytbil, och sökoptimerade tjänstesidor, bland annat för husbils- och husvagnsverkstad. Målet var detsamma som för alla våra kunder: att rätt besökare hittar sidan på Google och lätt tar kontakt.

## Om Grundaren

**Amina Abah** är fullstack-utvecklare i Borås och grundare av ArboWeb, som drivs som en del av ARBO AB.

- Har arbetat med webbplatser och webbappar i ungefär fem år
- Utbildad lärare i engelska innan övergången till mjukvaruutveckling, och förklarar därför tekniska saker på ett enkelt sätt
- Master i Information Technology and Learning vid Göteborgs universitet, med fokus på AI-säkerhet, människocentrerad design och dataskydd
- Kundarbete för Ahlgrens Husbilar

När du anlitar ArboWeb pratar du direkt med den som bygger din sajt.

## Vanliga Frågor (FAQ)

${faqs}

## Geografiska Tjänsteområden

ArboWeb är baserat i Borås. Vi hjälper företag i:

- **Borås** (huvudort)
- **Sandared, Dalsjöfors, Viskafors och Fristad** (orter i Borås kommun)
- **Bollebygd, Kinna (Mark kommun) och Ulricehamn**
- **Övriga Sjuhärad och Västra Götaland**
- **Hela Sverige**, eftersom webbutveckling, SEO och Google Ads fungerar på distans

## Kontakt

- E-post: ${siteConfig.email}
- Telefon: +46 73 735 00 19
- Kontaktsida: ${base}/contact
- Kostnadsfri SEO-analys: ${base}/get-started
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}