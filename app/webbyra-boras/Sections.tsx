'use client';

// Thin client wrappers: the Swedish content contains icon components, which
// can't be passed as props from a server component, so it is imported here.
import { Features } from '@/components/sections/Features';
import { Workflow } from '@/components/sections/Workflow';
import { GradientText } from '@/components/motion/Reveal';
import { boraServices, boraSteps } from '@/lib/content-sv';

export function Services() {
  return (
    <Features
      id="tjanster"
      columns={3}
      eyebrow="Tjänster"
      title={
        <>
          Webbyrå i Göteborg för företag som vill <GradientText>synas lokalt</GradientText>
        </>
      }
      intro="Snabba hemsidor och SEO för lokala företag, med en utvecklare som du pratar direkt med."
      items={boraServices}
    />
  );
}

export function Process() {
  return (
    <Workflow
      id="sa-gar-det-till"
      columns={3}
      eyebrow="Så går det till"
      title={
        <>
          Från analys till <GradientText>mätbara resultat</GradientText>
        </>
      }
      intro="Tre steg, fast pris och löpande uppföljning."
      items={boraSteps}
    />
  );
}