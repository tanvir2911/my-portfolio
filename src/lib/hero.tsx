"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { heroMarquee, heroStats, profile } from "@/lib/content";

export function Hero() {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 md:pb-24"
    >
      {/* Ambient field */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-field opacity-[0.55]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 h-[34rem] w-[34rem] rounded-full bg-green-wash blur-[100px] animate-blob"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/3 -left-40 h-[26rem] w-[26rem] rounded-full bg-green-wash blur-[110px] animate-blob"
        style={{ animationDelay: "-6s" }}
      />

      <div className="shell relative">
        {/* Availability pill */}
        <motion.div
          {...fadeUp(0)}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line-strong bg-paper-raised/80 py-1.5 pr-5 pl-2 text-sm backdrop-blur"
        >
          <span className="rounded-full bg-green px-2.5 py-1 text-[11px] font-bold tracking-widest text-paper-raised uppercase">
            Open to work
          </span>
          <span className="text-ink-soft">
            Building core banking &amp; agentic systems
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="display-type max-w-[14ch]">
          <motion.span {...fadeUp(0.08)} className="block">
            Backend
          </motion.span>
          <motion.span {...fadeUp(0.16)} className="block text-ink-faint">
            Engineer
          </motion.span>
          <motion.span
            {...fadeUp(0.24)}
            className="mt-4 flex items-center gap-4 text-green sm:gap-6"
          >
            <span className="inline-block h-[0.085em] w-[0.6em] shrink-0 rounded-full bg-green" />
            <span className="text-[0.33em] leading-[1.06] font-semibold tracking-tight sm:text-[0.3em]">
              Islamic Core
              <br />
              Banking
            </span>
          </motion.span>
        </h1>

        {/* Lead + actions */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <motion.p
            {...fadeUp(0.32)}
            className="max-w-[68ch] text-lead text-ink-soft"
          >
            I build high-throughput, regulated financial systems in Java and
            Spring&nbsp;Boot — and the agentic AI that operates them. Eight
            production banking modules run across six banks in Bangladesh,
            owning the ledger, the batch pipeline and the money movement that
            cannot be wrong.
          </motion.p>

          <motion.div
            {...fadeUp(0.4)}
            className="flex flex-wrap items-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-green px-7 py-3.5 font-semibold text-paper-raised transition-colors hover:bg-green-deep"
            >
              See the work
              <ArrowDown
                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                aria-hidden
              />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-7 py-3.5 font-semibold transition-colors hover:border-ink"
            >
              Get in touch
              <ArrowUpRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </a>
          </motion.div>
        </div>

        {/* Location line */}
        <motion.div
          {...fadeUp(0.46)}
          className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-ink-soft"
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4" aria-hidden />
            {profile.location}
          </span>
          <span aria-hidden>·</span>
          <a href={profile.github} className="link-underline">
            github.com/tanvir2911
          </a>
          <span aria-hidden>·</span>
          <a href={profile.linkedin} className="link-underline">
            LinkedIn
          </a>
        </motion.div>

        {/* Stats */}
        <motion.dl
          {...fadeUp(0.54)}
          className="mt-14 grid grid-cols-2 overflow-hidden rounded-[14px] border border-line lg:grid-cols-4"
        >
          {heroStats.map((stat) => (
            <div
              key={stat.label}
              className="border-b border-line bg-paper-raised p-6 sm:p-8 lg:border-b-0 [&:nth-child(odd)]:border-r lg:[&:not(:last-child)]:border-r lg:[&:nth-child(3)]:border-r-0 lg:[&:nth-child(4)]:border-r-0"
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <span className="block text-[clamp(2rem,4vw,3rem)] leading-none font-semibold tracking-tight text-ink">
                  {stat.value}
                </span>
                <span className="mt-3 block text-sm leading-snug text-ink-soft">
                  {stat.label}
                </span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Marquee */}
      <div className="relative mt-20 border-y border-line bg-night py-5 md:mt-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-night to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-night to-transparent"
        />
        <div className="flex overflow-hidden">
          <div
            className={
              reduce
                ? "flex shrink-0 items-center gap-8 pr-8"
                : "flex shrink-0 animate-marquee items-center gap-8 pr-8"
            }
          >
            {[...heroMarquee, ...heroMarquee].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-8 text-sm font-medium tracking-[0.18em] whitespace-nowrap text-paper/70 uppercase"
              >
                {item}
                <span className="h-1 w-1 rounded-full bg-green" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
