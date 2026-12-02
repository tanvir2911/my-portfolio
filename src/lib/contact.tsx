import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { GithubMark, LinkedinMark } from "@/lib/brand-icons";
import { profile } from "@/lib/content";
import { Reveal } from "@/lib/reveal";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-[var(--section-y)]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 grid-field opacity-40"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-green-wash blur-[110px]"
      />

      <div className="shell relative">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <span className="label-eyebrow">06 — Contact</span>
            <h2 className="mt-5 text-h1 text-balance">
              Let&apos;s build something that holds up.
            </h2>
            <p className="mx-auto mt-7 max-w-[56ch] text-lead text-ink-soft">
              I&apos;m open to backend and platform roles — core banking,
              fintech, distributed systems, and agentic AI applied to
              something that actually matters. Tell me what you&apos;re
              building and where it breaks.
            </p>

            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-green px-8 py-4 font-semibold text-paper-raised transition-colors hover:bg-green-deep"
              >
                <Mail className="h-4.5 w-4.5" aria-hidden />
                {profile.email}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-paper-raised/60 px-8 py-4 font-semibold backdrop-blur transition-colors hover:border-ink"
              >
                <Phone className="h-4.5 w-4.5" aria-hidden />
                {profile.phone}
              </a>
            </div>

            <div className="mt-10 flex items-center justify-center gap-5 text-sm text-ink-soft">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2"
              >
                <GithubMark className="h-4 w-4" />
                GitHub
              </a>
              <span aria-hidden>·</span>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2"
              >
                <LinkedinMark className="h-4 w-4" />
                LinkedIn
              </a>
              <span aria-hidden>·</span>
              <a
                href={profile.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline"
              >
                Portfolio
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
