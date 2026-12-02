import { ArrowUp } from "lucide-react";
import { GithubMark, LinkedinMark } from "@/lib/brand-icons";
import { navItems, profile } from "@/lib/content";

/**
 * The site is statically exported, so the copyright year is baked in at
 * build time. Bump this when the site is redeployed in a new year.
 */
const BUILD_YEAR = 2026;

export function Footer() {
  const year = BUILD_YEAR;

  return (
    <footer className="border-t border-line bg-night text-paper">
      <div className="shell py-14">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <p className="text-lg font-semibold tracking-tight">
              {profile.name}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-paper/55">
              {profile.role} — {profile.tagline}. Building regulated financial
              systems and the agentic AI that operates them.
            </p>
            <p className="mt-5 text-sm text-paper/40">{profile.location}</p>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <p className="label-eyebrow text-paper/40">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="link-underline text-sm text-paper/70 transition-colors hover:text-paper"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social */}
          <div>
            <p className="label-eyebrow text-paper/40">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-2 text-sm text-paper/70 transition-colors hover:text-paper"
                >
                  <GithubMark className="h-4 w-4" />
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-2 text-sm text-paper/70 transition-colors hover:text-paper"
                >
                  <LinkedinMark className="h-4 w-4" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="link-underline text-sm text-paper/70 transition-colors hover:text-paper"
                >
                  {profile.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-5 border-t border-line-invert pt-7 sm:flex-row sm:items-center">
          <p className="text-xs text-paper/40">
            © {year} {profile.name}. Built with Next.js, Tailwind CSS and Motion.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-xs font-medium text-paper/55 transition-colors hover:text-paper"
          >
            Back to top
            <span className="grid h-8 w-8 place-items-center rounded-full border border-line-invert transition-colors group-hover:border-paper/50">
              <ArrowUp
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5"
                aria-hidden
              />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
