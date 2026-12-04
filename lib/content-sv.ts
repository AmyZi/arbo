import { Globe, Search, CalendarCheck, TrendingUp, FileText, Rocket, Megaphone, PenLine } from 'lucide-react';
import type { Feature, Step, Faq } from '@/lib/content';

/* Swedish content for /webbyra-boras. Same shapes as lib/content.ts so the
   existing Features / Workflow / FAQ sections can render it unchanged. */

export const boraServices: Feature[] = [
  {
    icon: Globe,
    title: 'Hemsida för företag',
    description:
      'Snabba, mobilanpassade webbplatser som du enkelt uppdaterar själv. Byggda för att laddas fort och ranka bra.',
    accent: 'from-orange-500/20 to-red-500/10',
  },
  {
    icon: Search,
    title: 'SEO och synlighet på Google',
    description:
      'Teknisk SEO, sökordsanalys och lokalt innehåll så att kunder i Göteborg hittar dig när de söker efter det du erbjuder.',
    accent: 'from-pink-500/20 to-rose-500/10',
  },
  {
    icon: CalendarCheck,
    title: 'Bokning och skräddarsydda system',
    description:
      'Egna bokningsflöden, kalkylatorer och integrationer när en standardlösning inte räcker.',
    accent: 'from-red-500/20 to-pink-500/10',
  },
  {
    icon: TrendingUp,
    title: 'Mätning och förbättring',
    description:
      'Vi följer upp hastighet, Search Console och förfrågningar, och förbättrar det som faktiskt påverkar din synlighet.',
    accent: 'from-orange-500/20 to-red-500/10',
  },
   {
    icon: Megaphone,
    title: 'Google Ads',
    description:
      'Annonser som ger förfrågningar, inte bara klick. Vi sätter upp kampanjer, spårning och landningssidor och visar vad varje krona ger tillbaka.',
    accent: 'from-red-500/20 to-pink-500/10',
  },
  {
    icon: PenLine,
    title: 'Innehållsstrategi',
    description:
      'En tydlig plan för vad du ska publicera, utifrån vad dina kunder söker efter, så att innehållet både rankar och leder till kontakt.',
    accent: 'from-pink-500/20 to-rose-500/10',
  },
];

export const boraSteps: Step[] = [
  {
    step: '01',
    title: 'Kostnadsfri analys',
    description:
      'Vi går igenom din webbplats, dina konkurrenter och hur du syns i Göteborg idag.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Förslag med fast pris',
    description:
      'Du får ett tydligt förslag med omfattning, tidplan och pris innan något börjar.',
    icon: FileText,
  },
  {
    step: '03',
    title: 'Bygge och uppföljning',
    description:
      'Vi bygger, lanserar och mäter. Du ser vad som händer i Search Console.',
    icon: Rocket,
  },
];

export const boraFaqs: Faq[] = [
  {
    question: 'Vad kostar en hemsida i Göteborg?',
    answer:
      'Det beror på omfattningen. En enkel företagssajt kostar mindre än en sajt med bokning eller webbshop. Efter en kostnadsfri genomgång får du alltid ett fast pris.',
  },
  {
    question: 'Hur lång tid tar det innan jag syns på Google?',
    answer:
      'Tekniska förbättringar kan ge effekt inom några veckor, men nya sidor behöver oftast två till tre månader för att få stabila placeringar. Vi lovar inga placeringar, men visar hur utvecklingen mäts.',
  },
  {
    question: 'Jobbar ni bara med företag i Göteborg?',
    answer:
      'Nej. Vi utgår från Göteborg och Västra Götaland men arbetar digitalt med kunder i hela Sverige.',
  },
  {
    question: 'Hur fungerar SEO med AI för företag i Göteborg?',
    answer:
      'SEO med AI innebär att vi använder moderna AI-verktyg för att analysera sökdata, hitta lokala kundfrågor och optimera din hemsidas struktur betydligt snabbare än en traditionell byrå. Det sänker dina kostnader och gör att ditt företag syns både högt upp på Google och i AI-svar som ChatGPT, Gemini och Perplexity.',
  },
  {
    question: 'Vad ingår i den kostnadsfria SEO-analysen?',
    answer:
      'Vi går igenom teknik, innehåll och din lokala synlighet och ger dig tre konkreta prioriteringar. Det är ingen bindning.',
  },
];