'use client';
import { Features } from '@/components/sections/Features';
import { Workflow } from '@/components/sections/Workflow';
import { GradientText } from '@/components/motion/Reveal';
import { boraServices, boraSteps } from '@/lib/content-en';

export function Services() {
  return (
    <Features
      id="services"
      columns={3}
      eyebrow="Services"
      title={
        <>
          Web Agency in Göteborg for Businesses That Want to <GradientText>Stand Out Locally</GradientText>
        </>
      }
      intro="Fast websites and SEO for local businesses, working directly with your developer."
      items={boraServices}
    />
  );
}

export function Process() {
  return (
    <Workflow
      id="how-it-works"
      columns={3}
      eyebrow="How It Works"
      title={
        <>
          From Audit to <GradientText>Measurable Results</GradientText>
        </>
      }
      intro="Three steps, fixed pricing, and ongoing follow-up."
      items={boraSteps}
    />
  );
}