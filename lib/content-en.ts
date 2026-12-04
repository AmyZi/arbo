import { Globe, Search, CalendarCheck, TrendingUp, FileText, Rocket, Megaphone, PenLine } from 'lucide-react';
import type { Feature, Step, Faq } from '@/lib/content';

/* English content for /web-agency-boras (or /en/webbyra-boras). Same shapes as lib/content.ts
   so the existing Features / Workflow / FAQ sections can render it unchanged. */

export const boraServices: Feature[] = [
  {
    icon: Globe,
    title: 'Business Websites',
    description:
      'Fast, mobile-friendly websites that you can easily update yourself. Built to load quickly and rank well.',
    accent: 'from-orange-500/20 to-red-500/10',
  },
  {
    icon: Search,
    title: 'SEO & Google Visibility',
    description:
      'Technical SEO, keyword research, and local content so customers in Göteborg find you when searching for what you offer.',
    accent: 'from-pink-500/20 to-rose-500/10',
  },
  {
    icon: CalendarCheck,
    title: 'Booking & Custom Systems',
    description:
      'Custom booking flows, calculators, and integrations when an off-the-shelf solution is not enough.',
    accent: 'from-red-500/20 to-pink-500/10',
  },
  {
    icon: TrendingUp,
    title: 'Tracking & Optimization',
    description:
      'We monitor site speed, Search Console, and inquiries, improving the factors that actually drive your visibility.',
    accent: 'from-orange-500/20 to-red-500/10',
  },
  {
    icon: Megaphone,
    title: 'Google Ads',
    description:
      'Ads that generate leads, not just clicks. We set up campaigns, tracking, and landing pages, showing you the return on every krona spent.',
    accent: 'from-red-500/20 to-pink-500/10',
  },
  {
    icon: PenLine,
    title: 'Content Strategy',
    description:
      'A clear publishing plan based on what your customers are searching for, ensuring your content both ranks and converts.',
    accent: 'from-pink-500/20 to-rose-500/10',
  },
];

export const boraSteps: Step[] = [
  {
    step: '01',
    title: 'Free Audit',
    description:
      'We review your website, your competitors, and your current visibility in Göteborg.',
    icon: Search,
  },
  {
    step: '02',
    title: 'Fixed-Price Proposal',
    description:
      'You receive a clear proposal outlining scope, timeline, and price before any work begins.',
    icon: FileText,
  },
  {
    step: '03',
    title: 'Build & Follow-Up',
    description:
      'We build, launch, and measure. You track real progress directly in Search Console.',
    icon: Rocket,
  },
];

export const boraFaqs: Faq[] = [
  {
    question: 'How much does a website cost in Göteborg?',
    answer:
      'It depends on the scope. A simple business website costs less than a site with booking features or e-commerce. After a free consultation, you always receive a fixed price.',
  },
  {
    question: 'How long does it take to rank on Google?',
    answer:
      'Technical improvements can show results within a few weeks, while new pages typically take two to three months to achieve stable rankings. We never promise specific positions, but we transparently show how progress is measured.',
  },
  {
    question: 'Do you only work with businesses in Göteborg?',
    answer:
      'No. We are based in Göteborg and Västra Götaland, but we work digitally with clients across all of Sweden.',
  },
  {
    question: 'How does SEO with AI work for businesses in Göteborg?',
    answer:
      'SEO with AI means we use modern AI tools to analyze search data, uncover local customer questions, and optimize your site structure significantly faster than a traditional agency. This lowers your costs and helps your business appear both high on Google and in AI answers like ChatGPT, Gemini, and Perplexity.',
  },
  {
    question: 'What is included in the free SEO audit?',
    answer:
      'We review your technical setup, content, and local visibility, giving you three concrete priorities. There is no commitment required.',
  },
];