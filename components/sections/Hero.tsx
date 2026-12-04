"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero({ contactHref = "/get-started" }: { contactHref?: string }) {
  return (
    <section className="relative overflow-hidden pt-24 pb-20 sm:pt-28 sm:pb-28" aria-labelledby="arbo-h1">
      <style>{css}</style>
      {/* background layers (from the previous hero) */}
      <div className="absolute inset-0 bg-mesh-warm" />
      <div className="absolute inset-0 bg-grid mask-fade-b opacity-60" />
      <div className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-warm opacity-20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl text-center lg:text-left">
          <motion.h1
            id="arbo-h1"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="arbo-pill bg-gradient-warm font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl lg:text-5xl"
          >
            Vill du bygga en ny webbplats för ditt företag?
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg lg:mx-0"
          >
            Känns din nuvarande webbplats gammal eller långsam? Eller kanske den inte ger den
            försäljning du hoppas på. Låt en designledd webbyrå ta fram en åt dig. Jag bygger
            mobilanpassade och snabba, användarcentrerade webbplatser, e-handelslösningar samt
            webb- och appbaserade system som faktiskt ger resultat och når kunderna som söker
            efter dig.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-8 flex justify-center lg:justify-start"
          >
            <Link
              href={contactHref}
              className="group inline-flex h-12 w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-warm px-6 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:shadow-orange-500/40 hover:brightness-105 sm:w-auto"
            >
              Kontakta oss
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

const css = `
@property --a{syntax:'<angle>';initial-value:0deg;inherits:false}
@keyframes arbo-spin{to{--a:360deg}}
.arbo-pill{--sweep:conic-gradient(from var(--a),transparent 0 50%,rgba(255,255,255,.55) 85%,#fff 100%);
  --glow:conic-gradient(from var(--a),transparent 0 50%,rgba(240,110,40,.55) 85%,rgba(240,110,40,.9) 100%);
  position:relative;isolation:isolate;display:block;border-radius:1.6rem;padding:1.1em 1.25em;
  animation:arbo-spin 5s linear infinite}
.arbo-pill::before,.arbo-pill::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none}
.arbo-pill::before{z-index:-1;inset:-2px;background:var(--glow);filter:blur(24px);opacity:.8}
.arbo-pill::after{padding:2px;background:var(--sweep);filter:drop-shadow(0 0 2px rgba(255,255,255,.8));
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
@media(min-width:640px){.arbo-pill{border-radius:2rem}}
@media(prefers-reduced-motion:reduce){.arbo-pill{animation:none}}
`;