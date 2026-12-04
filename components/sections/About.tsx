import Image from 'next/image';
import type { ReactNode } from 'react';
import { Reveal, GradientText } from '@/components/motion/Reveal';

type AboutProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  paragraphs?: string[];
  facts?: string[];
  photo?: string;
  photoAlt?: string;
  name?: string;
  role?: string;
};

export function About({
  id = 'about',
  eyebrow = 'About',
  title = (
    <>
      Meet the developer behind <GradientText>ArboWeb</GradientText>
    </>
  ),
  paragraphs = [
    "I'm Amina Abah, a full-stack developer based in Göteborg, Sweden. I've spent about five years building websites and web apps, and I run ArboWeb as part of ARBO AB.",
    'Before moving into software I trained and worked as an English teacher, which is why I explain technical work in plain language. I later completed a master’s degree in Information Technology and Learning at the University of Gothenburg, with a focus on AI safety, human-centred design and data privacy.',
    'When you work with ArboWeb you talk directly to the person who builds your site.',
  ],
  facts = [
    'Full-stack developer, about 5 years',
    'Based in Göteborg, Sweden',
    'Master’s in Information Technology and Learning, University of Gothenburg',
    'Client work for Ahlgrens Husbilar',
  ],
  photo = '/images/amina-abah.jpeg',
  photoAlt = 'Amina Abah, full-stack developer and founder of ArboWeb',
  name = 'Amina Abah',
  role = 'Founder and developer, ArboWeb',
}: AboutProps) {
  return (
    <section id={id} className="relative py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-16 lg:px-8">
        <Reveal className="mx-auto w-full max-w-sm lg:mx-0">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-warm opacity-20 blur-2xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-slate-200/60 shadow-xl shadow-orange-500/10 dark:border-white/10">
              <Image
                src={photo}
                alt={photoAlt}
                fill
                sizes="(min-width: 1024px) 380px, 90vw"
                className="object-cover object-[50%_60%]"
              />
            </div>
          </div>
          <p className="mt-4 font-display text-lg font-semibold text-foreground">{name}</p>
          <p className="text-sm text-muted-foreground">{role}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <span className="text-sm font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
            {eyebrow}
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <div className="mt-5 space-y-4 text-lg text-muted-foreground">
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {facts.map((f) => (
              <li
                key={f}
                className="rounded-xl border border-orange-500/20 bg-orange-500/5 px-4 py-3 text-sm font-medium text-foreground"
              >
                {f}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}