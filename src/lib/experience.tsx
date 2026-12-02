import { experience } from "@/lib/content";
import { Reveal } from "@/lib/reveal";

export function Experience() {
  return (
    <section id="experience" className="relative py-[var(--section-y)]">
      <div className="shell">
        <Reveal>
          <span className="label-eyebrow">03 — Experience</span>
          <h2 className="mt-4 max-w-[16ch] text-h1">
            Two companies. One throughline: correctness.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-16 lg:space-y-24">
          {experience.map((role, idx) => (
            <Reveal key={role.company}>
              <div className="grid gap-8 lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)] lg:gap-14">
                {/* Role meta */}
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <span className="label-eyebrow">
                    {String(idx + 1).padStart(2, "0")} — {role.period}
                  </span>
                  <h3 className="mt-4 text-h3 leading-tight font-semibold tracking-tight text-ink">
                    {role.title}
                  </h3>
                  <p className="mt-3 font-semibold text-green">{role.company}</p>
                  <p className="mt-1 text-sm text-ink-faint">{role.location}</p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {role.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-line bg-paper-raised px-3 py-1 text-[12px] font-medium text-ink-soft"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Body */}
                <div>
                  <p className="max-w-[68ch] leading-relaxed text-ink-soft">
                    {role.blurb}
                  </p>

                  <ul className="mt-8 space-y-4 border-l-2 border-line pl-6">
                    {role.achievements.map((a) => (
                      <li key={a} className="relative leading-relaxed text-ink-soft">
                        <span
                          aria-hidden
                          className="absolute top-[0.7em] -left-[1.9rem] h-2 w-2 rounded-full bg-green ring-4 ring-paper"
                        />
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
