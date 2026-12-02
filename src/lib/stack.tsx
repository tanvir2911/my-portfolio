import { skillGroups } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "@/lib/reveal";

export function Stack() {
  return (
    <section id="stack" className="relative py-[var(--section-y)]">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label-eyebrow">04 — Stack</span>
              <h2 className="mt-4 max-w-[14ch] text-h1">
                Depth over a checklist.
              </h2>
            </div>
            <p className="max-w-[46ch] text-ink-soft">
              The tools change. The fundamentals — memory models, isolation
              levels, failure semantics, evaluation — decide whether a system
              survives contact with production.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 overflow-hidden rounded-[14px] border border-line">
          <RevealGroup className="grid sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <RevealItem
                key={group.title}
                className="h-full border-b border-line sm:[&:nth-last-child(-n+2)]:border-b-0 lg:border-b-0 lg:[&:nth-last-child(-n+4)]:border-b lg:[&:nth-child(4n+1)]:border-l lg:[&:nth-child(4n+2)]:border-l lg:[&:nth-child(4n+3)]:border-l"
              >
                <div className="h-full bg-paper-raised p-7 transition-colors hover:bg-paper-sunk sm:p-8">
                  <h3 className="text-h3 leading-tight font-semibold tracking-tight text-ink">
                    {group.title}
                  </h3>
                  <ul className="mt-5 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-[14.5px] leading-snug text-ink-soft"
                      >
                        <span
                          aria-hidden
                          className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-green/70"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}
