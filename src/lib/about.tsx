import { principles } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "@/lib/reveal";

export function About() {
  return (
    <section id="about" className="relative py-[var(--section-y)]">
      <div className="shell">
        <div className="grid items-start gap-14 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
          <Reveal>
            <span className="label-eyebrow">02 — About</span>
            <h2 className="mt-4 max-w-[15ch] text-h1">
              Discipline, applied to money.
            </h2>
            <p className="mt-7 max-w-[56ch] text-lead text-ink-soft">
              I work on Ababil — a ground-up Shariah-compliant Islamic core
              banking platform on Java microservices, meeting Bangladesh Central
              Bank regulations and deployed at NCC Bank, Prime Bank, The City
              Bank, Social Islami Bank, Al Arafah Islami Bank and Union Bank.
            </p>
            <p className="mt-5 max-w-[56ch] text-ink-soft">
              Within the General Banking team I own eight production modules.
              That means owning the General Ledger, the batch transaction
              pipeline and the idempotency logic that guarantees a retried
              transfer never posts twice.
            </p>
          </Reveal>

          <div className="overflow-hidden rounded-[14px] border border-line">
            <RevealGroup>
              {principles.map((principle, i) => (
                <RevealItem
                  key={principle.title}
                  className="border-b border-line last:border-b-0"
                >
                  <div className="group h-full bg-paper-raised p-7 transition-colors hover:bg-paper-sunk sm:p-9">
                    <div className="flex items-start gap-5">
                      <span className="mt-1 text-micro font-bold tracking-widest text-green tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="text-h3 font-semibold tracking-tight text-ink">
                          {principle.title}
                        </h3>
                        <p className="mt-3 leading-relaxed text-ink-soft">
                          {principle.body}
                        </p>
                      </div>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
