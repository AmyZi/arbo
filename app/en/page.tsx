import { Hero } from '@/components/sections/Hero';
import { LogoCloud } from '@/components/sections/LogoCloud';
import { Manifesto } from '@/components/sections/Manifesto';
import { Workflow } from '@/components/sections/Workflow';
import { Features } from '@/components/sections/Features';
import { Stats } from '@/components/sections/Stats';
import { About } from '@/components/sections/About';
import { Pricing } from '@/components/sections/Pricing';
import { SummarySection } from "@/components/sections/SummarySection";
import { FAQ } from '@/components/sections/FAQ';
import { Newsletter } from '@/components/sections/Newsletter';
import { siteConfig } from '@/lib/content';
import { baseNodes, webPage, graph } from "@/lib/schema";
import { JsonLd } from "@/components/JsonLd";
import { Services } from './enServices';

export default function Home() {
   const data = graph([
    ...baseNodes(true),
    webPage({
      path: "/en",
      name: "ArboWeb | Web development and SEO for Swedish businesses", // match your real <title>
      description: siteConfig.description, // match your meta description
      lang: "en",
    }),
  ]);

  return (
    <>
      <JsonLd data={data} />
      <main>
        <Hero
        title="Does your business need a new website?"
        description="Does your current site feel outdated, slow, or struggle to convert visitors? As a design-focused web agency, we build fast, mobile-friendly websites, e-commerce solutions, and custom systems that reach the right customers and deliver measurable results."
        ctaLabel="Contact us"
        ctaHref="/get-started"
       />
       <SummarySection
          id="summary"
          eyebrow="Summary · Digital agency in Göteborg & Sandared"
          title="The most cost-effective way to scale your business with"
          highlight="search engine optimization and AI"
          body={
            <>
              ArboWeb is a developer-led <strong>digital and SEO agency in Göteborg</strong> that helps small
              businesses across Sjuhärad – from central Göteborg to <strong>Sandared</strong> – win more
              customers online without heavy agency fees. By combining modern web development with{" "}
              <strong>AI-powered SEO</strong>, we build fast websites that rank on Google and in AI search
              (ChatGPT, Gemini and Perplexity).
            </>
          }
          items={[
            {
              title: "Affordable SEO with no middlemen",
              text: "AI-efficient workflows lower the hourly cost and deliver clear returns from day one.",
            },
            {
              title: "Local SEO in Göteborg & Sandared",
              text: "Targeted optimization that captures ready-to-buy customers in your area.",
            },
            {
              title: "Fast website built to convert",
              text: "Technically optimized code with structured data that both Google and AI models understand.",
            },
          ]}
        />
        <Services />
        <Pricing locale="en" ctaHrefBase="/" />
        <LogoCloud />
        <Manifesto />
        <Workflow />
        <Features />
        <Stats />
        <About />
        <Pricing />
        <FAQ />
        <Newsletter />
      </main>
    </>
  );
}