import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/lib/content";
import { Reveal, RevealGroup, RevealItem } from "@/lib/reveal";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[14px] border border-line bg-paper-raised transition-all duration-500 hover:border-line-strong hover:shadow-[0_24px_60px_-30px_rgba(35,46,48,0.35)]">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4 sm:px-8">
        <span className="label-eyebrow">{project.kicker}</span>
        {project.featured && (
          <span className="rounded-full bg-green-wash px-3 py-1 text-[11px] font-bold tracking-widest text-green uppercase">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col px-6 py-8 sm:px-8 sm:py-10">
        <h3 className="text-h2 leading-[1.05] font-semibold tracking-tight text-ink">
          {project.title}
        </h3>

        <p className="mt-5 max-w-[68ch] leading-relaxed text-ink-soft">
          {project.description}
        </p>

        {/* Metrics */}
        {project.metrics.length > 0 && (
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {project.metrics.map((m) => (
              <div key={m.label}>
                <dt className="text-micro font-medium tracking-[0.14em] text-ink-faint uppercase">
                  {m.label}
                </dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight text-ink">
                  {m.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {/* Highlights */}
        <ul className="mt-8 space-y-3.5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-ink-soft">
              <span
                aria-hidden
                className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-green"
              />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        {/* Stack */}
        <ul className="mt-9 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-line bg-paper px-3 py-1.5 text-[12.5px] font-medium text-ink-soft transition-colors group-hover:border-line-strong"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.link && (
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-green transition-colors hover:text-green-deep"
          >
            {project.link.label}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="relative py-[var(--section-y)]">
      <div className="shell">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <span className="label-eyebrow">01 — Selected work</span>
              <h2 className="mt-4 max-w-[15ch] text-h1">
                Systems that carry real weight.
              </h2>
            </div>
            <p className="max-w-[46ch] text-ink-soft">
              Every project below is built to answer a question I have actually
              had to answer in production — how to move money safely, how to
              keep a batch window from failing, and how to make an autonomous
              system accountable for what it does.
            </p>
          </div>
        </Reveal>

        <RevealGroup className="mt-16 grid gap-6 lg:grid-cols-2">
          {projects.map((project) => (
            <RevealItem key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
