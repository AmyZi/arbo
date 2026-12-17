import { siteConfig } from '@/lib/content';

export const dynamic = 'force-static';

const base = siteConfig.url;

const link = (title: string, path: string, description: string) =>
  `- [${title}](${base}${path}): ${description}`;

export function GET() {
  const body = [
    '# ArboWeb',
    '',
    '> ArboWeb (även sökt som "Arbo Web") är en utvecklarledd webbyrå, AI-SEO/GEO-byrå och Google Ads-konsult i Borås, driven av ARBO AB och grundad av fullstack-utvecklaren Amina Abah. Vi bygger snabba, konverteringsfokuserade hemsidor i Next.js och arbetar med teknisk SEO, Generative Engine Optimization (GEO), lokal SEO och Google Ads med konverteringsspårning för små och medelstora företag i Borås, Göteborg, Sjuhärad och resten av Sverige. Du pratar direkt med utvecklaren som bygger din sajt, utan mellanhänder.',
    '',
    `Fullständig kunskapsbas för AI-assistenter (tjänster, priser, FAQ, grundare, områden): ${base}/llms-full.txt`,
    '',
    'ArboWeb är en digital byrå (digitalbyrå) i Borås som kombinerar fullstack-webbutveckling, AI-SEO/GEO och betald sökannonsering (Google Ads). Vi bygger snabba hemsidor i Next.js eller WordPress, implementerar skräddarsydd strukturerad data (JSON-LD schema) och optimerar innehåll så att företag både rankar på Google och rekommenderas i AI-sökmotorer som ChatGPT, Gemini, Perplexity och Google AI Overviews. Vi sätter även upp lönsamma Google Ads-sökkampanjer med teknisk Google Tag-spårning, Consent Mode v2 och konverteringsoptimerade landningssidor. Första steget är alltid en kostnadsfri SEO-, GEO- eller Google Ads-analys utan bindning.',
    '',
    `English summary: ArboWeb is a developer-led web agency, AI SEO / GEO agency, and Google Ads consultancy based in Borås, Sweden, serving clients in Borås, Göteborg, Sjuhärad and across Sweden. We build fast Next.js websites and offer technical SEO, Generative Engine Optimization (GEO), local SEO, and Google Ads management with conversion tracking for small businesses in Sweden. English page: ${base}/en`,
    '',
    '## Kärntjänster & Sidor',
    link('ArboWeb startsida', '/', 'Översikt över webbyrån i Borås: webbutveckling, SEO, kundexempel (Ahlgrens Husbilar), om grundaren, FAQ och kontakt.'),
    link('AI-SEO & GEO (Generative Engine Optimization)', '/ai-seo', 'AI-sökoptimering, teknisk SEO, Core Web Vitals och JSON-LD strukturerad data som gör att ditt företag rankar på Google och rekommenderas av ChatGPT, Perplexity och Google AI Overviews.'),
    link('Google Ads-konsult & Konverteringsoptimering', '/google-ads', 'Uppsättning och optimering av lönsamma Google Ads-sökkampanjer, negativa sökord, Google Tag-konverteringsspårning, Consent Mode v2 och snabba landningssidor som konverterar.'),
    link('Webbyrå i Borås', '/webbyra-boras', 'Hemsidor och webbutveckling för småföretag i Borås: tjänster, paket, process, kundexempel och vanliga frågor.'),
    link('SEO-byrå i Borås', '/seo-byra-boras', 'Lokal SEO, sökmotoroptimering och teknisk SEO i Borås: Core Web Vitals, Google-företagsprofil, on-page, schema och uppföljning i Search Console.'),
    link('Tjänster (hemsidor, SEO, Google Ads, innehållsstrategi)', '/webbyra-boras#tjanster', 'Sektion med alla tjänster: hemsida för företag, SEO, bokning och skräddarsydda system, Google Ads, innehållsstrategi samt mätning och förbättring.'),
    link('Content Marketing & AI-innehållsstrategi', '/content-marketing', 'Utvecklarledd content marketing, sökords- och AI-frågeanalys, copywriting och JSON-LD strukturerat innehåll som rankar på Google och citeras i ChatGPT, Gemini och Google AI Overviews.'),
    '',
    '## Priser & Kontakt',
    link('Priser och paket', '/webbyra-boras#priser', 'Kostnadsfri SEO-analys (0 kr), Rank & Track löpande SEO (2 990 kr/mån exkl. moms) och skräddarsydd webbplats (offert, fast pris efter genomgång).'),
    link('Begär kostnadsfri SEO-analys', '/get-started', 'Formulär för att komma igång med en kostnadsfri analys utan bindning.'),
    link('Kontakt', '/contact', 'Kontaktuppgifter till ArboWeb i Borås: e-post och telefon.'),
    '',
    '## Lokal Närvaro (Borås, Göteborg & Sjuhärad)',
    'ArboWeb är baserat i Borås och hjälper företag i Borås, Göteborg, Sjuhärad och övriga Västra Götaland, bland annat i Sandared, Dalsjöfors, Viskafors, Fristad, Bollebygd, Kinna och Ulricehamn. Vi söker aktivt nya kunduppdrag i Göteborg. Arbetet sker digitalt, så vi tar även uppdrag i resten av Sverige.',
    link('Webbyrå Borås (webbyråer, digital byrå)', '/webbyra-boras', 'Webbyrå och digitalbyrå i Borås med utvecklare i teamet. Snabba hemsidor för lokala företag.'),
    link('SEO Borås (SEO-byrå, sökmotoroptimering)', '/seo-byra-boras', 'SEO-byrå i Borås för företag i Borås, Sandared, Dalsjöfors och Viskafors, med lokal SEO och teknisk SEO.'),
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