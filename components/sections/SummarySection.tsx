"use client";
import * as React from "react";
import { CheckCircle2 } from "lucide-react";
import { GradientText, Reveal } from "@/components/motion/Reveal";

export interface SummaryItem {
  title: React.ReactNode;
  text: React.ReactNode;
}

export interface SummarySectionProps {
  /** Anchor id for in-page links, e.g. "sammanfattning" / "summary" */
  id?: string;
  /** Small uppercase label above the heading */
  eyebrow: React.ReactNode;
  /** First part of the H2 (plain text) */
  title: React.ReactNode;
  /** Highlighted part of the H2, rendered with <GradientText> */
  highlight?: React.ReactNode;
  /** Intro paragraph. May contain <strong> etc. */
  body: React.ReactNode;
  /** Feature cards (3 fit the grid best) */
  items: SummaryItem[];
}

export function SummarySection({ id, eyebrow, title, highlight, body, items }: SummarySectionProps) {
  const headingId = React.useId();
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="relative border-y border-border/50 bg-muted/20 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <article className="rounded-2xl border border-border/60 bg-card/70 p-6 shadow-sm backdrop-blur-sm sm:p-10">
            <span className="text-xs font-semibold uppercase tracking-widest text-orange-600 dark:text-orange-400">
              {eyebrow}
            </span>
            <h2
              id={headingId}
              className="mt-2 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
            >
              {title}
              {highlight ? (
                <>
                  {" "}
                  <GradientText>{highlight}</GradientText>
                </>
              ) : null}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{body}</p>

            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {items.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-border/50 bg-background/60 p-4"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-600 dark:text-orange-400" />
                  <div className="text-sm">
                    <strong className="block font-semibold text-foreground">{item.title}</strong>
                    <span className="text-muted-foreground">{item.text}</span>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>
    </section>
  );
}

export default SummarySection;