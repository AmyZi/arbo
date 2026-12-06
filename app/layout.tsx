// @ts-ignore: side-effect import for global CSS (handled by Next.js)
import Script from 'next/script';
import './globals.css';
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/sonner';
import { JsonLd } from '@/components/JsonLd';
import { siteConfig } from '@/lib/content';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import SiteChrome from '@/components/SiteChrome';
import { Bricolage_Grotesque } from 'next/font/google';

const heading = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-heading',
});

const sora = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
});

const siteUrl = 'https://www.arboweb.com'; // Ensure canonical www domain
const ogImage = '/og-image.svg';

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#f97316',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: 'ArboWeb',
  title: {
    default: 'Webbyrå i  – Hemsidor & SEO som syns på Google | ArboWeb',
    template: '%s | ArboWeb',
  },
  description:
    'ArboWeb är en webbyrå i Göteborg som bygger snabba hemsidor, lokal SEO och konverterande webbplatser som hjälper företag att synas på Google och få fler kunder.',
  authors: [{ name: 'ArboWeb', url: siteUrl }],
  creator: 'ArboWeb',
  publisher: 'ArboWeb',
  openGraph: {
    type: 'website',
    locale: 'sv_SE',
    siteName: 'ArboWeb',
    title: 'Webbyrå i Göteborg – Hemsidor & SEO som syns på Google | ArboWeb',
    description:
      'Skräddarsydda hemsidor och lokal SEO för företag i Göteborg och hela Sverige.',
    images: [
      {
        url: ogImage,
        width: 1200,
        height: 630,
        alt: 'ArboWeb – Webbyrå och SEO i Göteborg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Webbyrå i Göteborg – Hemsidor & SEO | ArboWeb',
    description:
      'Syns lokalt på Google och få fler kunder med hemsidor och SEO från ArboWeb.',
    images: [ogImage],
    creator: '@ArboWeb',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

const serviceCatalog = [
   'Webbutveckling & Hemsidor',
    'Sökmotoroptimering (SEO)',
    'Lokal SEO i Göteborg',
    'Konverteringsoptimerade landningssidor',
    'Google Ads (annonsering på Google)',
    'Innehållsstrategi',
    'WordPress & skräddarsydda webbsystem',
];

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'LocalBusiness'],
    '@id': `${siteUrl}/#organization`,
    name: 'ArboWeb',
    alternateName: siteConfig.name,
    url: siteUrl,
    image: `${siteUrl}${ogImage}`,
    logo: `${siteUrl}/Arbologo.png`,
    email: siteConfig.email,
    telephone: '+46 73 735 00 19',
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Gånghestersvägen 129',
      addressLocality: 'Göteborg',
      postalCode: '507 62',
      addressCountry: 'SE',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 57.7118,
      longitude: 12.9765,
    },
    areaServed: [
      { '@type': 'City', name: 'Göteborg' },
      { '@type': 'Country', name: 'Sweden' },
    ],
    slogan: 'Webbyrå i Göteborg – Hemsidor & SEO som ger fler kunder',
    sameAs: [
      'https://www.linkedin.com/company/arboweb',
      'https://www.instagram.com/ArboWeb',
      'https://www.tiktok.com/@arboweb',
    ],
    knowsAbout: serviceCatalog,
    makesOffer: serviceCatalog.map((name) => ({
      '@type': 'Offer',
      itemOffered: {
        '@type': 'Service',
        name,
        audience: { '@type': 'Audience', audienceType: 'Företagare och småföretag' },
      },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    name: 'ArboWeb',
    url: siteUrl,
    publisher: { '@id': `${siteUrl}/#organization` },
    inLanguage: ['sv-SE', 'en-US'],
    potentialAction: {
      '@type': 'SearchAction',
      target: `${siteUrl}/blog?search={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sv" className={`${heading.variable} ${sora.variable}`} suppressHydrationWarning>
      <body className="font-sans bg-background text-foreground">
        <head>
          <script
            async
            src="https://www.googletagmanager.com/gtag/js?id=GTM-PPTV6FSC"
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'GT-PPTV6FSC');
                gtag('config', 'G-P7SXZTDV');
              `,
            }}
          />
        </head>
        <JsonLd data={structuredData} />
        <SiteChrome>
          <Navbar />
        </SiteChrome>
        <main>{children}</main>
        <Toaster />
        <SiteChrome>
          <Footer />
        </SiteChrome>
      </body>
    </html>
  );
}