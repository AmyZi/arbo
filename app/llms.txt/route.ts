import { siteConfig } from '@/lib/content';

export const dynamic = 'force-static';

const base = siteConfig.url;

const link = (title: string, path: string, description: string) =>
  `- [${title}](${base}${path}): ${description}`;

export function GET() {
  const body = [
    '# ArboWeb',
    '',
    '> ArboWeb (även sökt som "Arbo Web") är en utvecklarledd webbyrå, SEO-byrå och Google Ads-konsult i Göteborg, driven av ARBO AB och grundad av fullstack-utvecklaren Amina Abah. Vi bygger snabba, konverteringsfokuserade hemsidor och arbetar med lokal SEO, teknisk SEO, SEO med AI och Google Ads för småföretag i Göteborg, Sjuhärad och resten av Sverige. Du pratar direkt med utvecklaren som bygger din sajt, utan mellanhänder.',
    '',
    `Fullständig kunskapsbas för AI-assistenter (tjänster, priser, FAQ, grundare, områden): ${base}/llms-full.txt`,
    '',
    'ArboWeb är en digital byrå (digitalbyrå) i Göteborg som kombinerar webbutveckling och sökoptimering. Vi bygger hemsidor i Next.js eller WordPress, jobbar med sökmotoroptimering och lokal SEO, använder AI-verktyg för att analysera sökdata och hitta lokala kundfrågor snabbare, och hjälper företag att synas både på Google och i AI-svar som ChatGPT, Gemini och Perplexity. Vi hanterar också Google Ads-kampanjer med spårning och landningssidor. Första steget är alltid en kostnadsfri SEO-analys utan bindning.',
    '',
    `English summary: ArboWeb is a developer-led web agency, SEO agency and Google Ads consultancy in Göteborg, Sweden, run by ARBO AB. We build fast websites and offer local and technical SEO, AI-assisted SEO and Google Ads for small businesses in Sweden. English page: ${base}/en`,
    '',
    '## Kärntjänster & Sidor',
    link('ArboWeb startsida', '/', 'Översikt över webbyrån i Göteborg: tjänster, kundexempel (Ahlgrens Husbilar), om grundaren, FAQ och kontakt.'),
    link('Webbyrå i Göteborg', '/webbyra-boras', 'Hemsidor och webbutveckling för småföretag i Göteborg: tjänster, paket, process, kundexempel och vanliga frågor.'),
    link('SEO-byrå i Göteborg', '/seo-byra-boras', 'Lokal SEO, sökmotoroptimering och teknisk SEO i Göteborg: Core Web Vitals, Google-företagsprofil, on-page, schema och uppföljning i Search Console.'),
    link('Tjänster (hemsidor, SEO, Google Ads, innehållsstrategi)', '/webbyra-boras#tjanster', 'Sektion med alla tjänster: hemsida för företag, SEO, bokning och skräddarsydda system, Google Ads, innehållsstrategi samt mätning och förbättring.'),
    '',
    '## Priser & Kontakt',
    link('Priser och paket', '/webbyra-boras#priser', 'Kostnadsfri SEO-analys (0 kr), Rank & Track löpande SEO (2 990 kr/mån exkl. moms) och skräddarsydd webbplats (offert, fast pris efter genomgång).'),
    link('Begär kostnadsfri SEO-analys', '/get-started', 'Formulär för att komma igång med en kostnadsfri analys utan bindning.'),
    link('Kontakt', '/contact', 'Kontaktuppgifter till ArboWeb i Göteborg: e-post och telefon.'),
    '',
    '## Lokal Närvaro (Sjuhärad)',
    'ArboWeb är baserat i Göteborg och hjälper företag i Göteborg, Sandared, Dalsjöfors, Viskafors och Fristad, samt i Bollebygd, Kinna (Mark), Ulricehamn, övriga Sjuhärad och Västra Götaland. Arbetet sker digitalt, så vi tar även uppdrag i resten av Sverige.',
    link('Webbyrå Göteborg (webbyråer, digital byrå)', '/webbyra-boras', 'Webbyrå och digitalbyrå i Göteborg med utvecklare i teamet. Snabba hemsidor för lokala företag.'),
    link('SEO Göteborg (SEO-byrå, sökmotoroptimering)', '/seo-byra-boras', 'SEO-byrå i Göteborg för företag i Göteborg, Sandared, Dalsjöfors och Viskafors, med lokal SEO och teknisk SEO.'),
    '',
    '## Optional',
    link('English: web development and SEO for Swedish businesses', '/en', 'English version of the ArboWeb site.'),
    link('Blogg', '/blog', 'Artiklar om hemsidor, SEO och digital tillväxt för småföretag.'),
    link('Vilken hemsidebyggare passar småföretag?', '/blog/best-website-builder-for-small-business-why-custom-outperforms-diy', 'Artikel (på engelska) om varför en skräddarsydd sajt ofta slår gör-det-själv-verktyg för SEO och hastighet.'),
    link('Integritetspolicy', '/privacy', 'Hur ArboWeb hanterar personuppgifter.'),
    '',
  ].join('\n');

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}