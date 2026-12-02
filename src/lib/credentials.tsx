import { GraduationCap, Award } from "lucide-react";
import { certification, education, faqs } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "@/lib/reveal";

export function Credentials() {
  return (
    <section className="relative py-[var(--section-y)]">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Education */}
          <Reveal>
            <span className="label-eyebrow">05 — Credentials</span>
            <h2 className="mt-4 max-w-[11ch] text-h1">
              A pivot, done deliberately.
            </h2>
            <p className="mt-6 max-w-[54ch] text-ink-soft">
              I came to engineering through a structured enterprise-systems
              programme after an MSc in Soil Science. The analytical rigour
              transferred directly — a ledger is a measurement problem before
              it is a software problem.
            </p>

            <div className="mt-10 space-y-8">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="border-l-2 border-green pl-6"
                >
                  <div className="flex items-start gap-3">
                    <GraduationCap
                      className="mt-1 h-5 w-5 shrink-0 text-green"
                      aria-hidden
                    />
                    <div>
                      <h3 className="text-h3 leading-tight font-semibold tracking-tight text-ink">
                        {item.degree}
                      </h3>
                      <p className="mt-1.5 text-ink-soft">{item.school}</p>
                      <p className="mt-1 text-sm text-ink-faint">
                        {item.period} · {item.score}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="border-l-2 border-line-strong pl-6">
                <div className="flex items-start gap-3">
                  <Award
                    className="mt-1 h-5 w-5 shrink-0 text-ink-soft"
                    aria-hidden
                  />
                  <div>
                    <h3 className="text-h3 leading-tight font-semibold tracking-tight text-ink">
                      {certification.title}
                    </h3>
                    <p className="mt-1.5 text-ink-soft">{certification.issuer}</p>
                    <p className="mt-3 max-w-[52ch] leading-relaxed text-sm text-ink-faint">
                      {certification.detail}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* FAQ */}
          <div className="overflow-hidden rounded-[14px] border border-line">
            <RevealGroup>
              {faqs.map((faq) => (
                <RevealItem key={faq.q} className="border-b border-line last:border-b-0">
                  <details className="group h-full bg-paper-raised p-7 transition-colors open:bg-paper-sunk sm:p-8">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-h3 leading-tight font-semibold tracking-tight text-ink marker:hidden">
                      {faq.q}
                      <span
                        aria-hidden
                        className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-line-strong text-ink-soft transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <p className="mt-5 max-w-[58ch] leading-relaxed text-ink-soft">
                      {faq.a}
                    </p>
                  </details>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
