# Portfolio — Md. Mozammel Hossain

A statically-exported portfolio site for a backend engineer working on Islamic core
banking and agentic AI.

**Stack:** Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 ·
Motion · lucide-react · `next/font`

---

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build → static export in `out/` |
| `npm run start` | Serve the production build |
| `npm run og` | Regenerate `public/og.png` (the social share image) |
| `npm run lint` | ESLint |

**Node 20.9+ is required** — that is the minimum for Next.js 16.

---

## Editing content

All copy lives in one file: **`src/lib/content.ts`**.

It exports the profile, navigation, stats, projects, experience roles, skill groups,
principles, education, certification and FAQs. Every section renders from it, so a copy
change is a one-file edit — no hunting through components.

### Design tokens

Tokens live at the top of **`src/app/globals.css`** under `:root`:

| Token | Purpose |
|---|---|
| `--paper` / `--ink` | Background and text |
| `--ink-soft` / `--ink-faint` | Secondary and tertiary text |
| `--green` | The single accent colour |
| `--fs-display` … `--fs-micro` | Type scale (all `clamp()`-based) |
| `--gutter` / `--section-y` | Layout rhythm |

The palette and type scale are WCAG AA contrast-checked. If you change `--ink-faint` or
`--green`, re-check contrast on the paper background.

---

## Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout, fonts, metadata
│   ├── page.tsx            # Section composition
│   ├── globals.css         # Design tokens + base styles
│   └── favicon.ico
├── lib/
│   ├── content.ts          # ← all site copy
│   ├── header.tsx          # Nav + mobile sheet
│   ├── hero.tsx
│   ├── work.tsx            # Selected projects
│   ├── about.tsx           # Principles
│   ├── experience.tsx      # Role timeline
│   ├── stack.tsx           # Skills grid
│   ├── credentials.tsx     # Education, certification, FAQ
│   ├── contact.tsx
│   ├── footer.tsx
│   ├── reveal.tsx          # Scroll-reveal primitives
│   ├── brand-icons.tsx     # GitHub / LinkedIn marks
│   └── cn.ts               # Class merge helper
public/
├── og.png                  # Social share image
├── robots.txt
└── sitemap.xml
```

---

## Accessibility

- Skip-to-content link, one `h1`, ordered heading hierarchy
- All interactive elements have accessible names
- Focus-visible outlines on the green accent
- `prefers-reduced-motion` disables every animation and reveals content immediately
- Zero contrast failures against WCAG AA

---

## Deployment

The site is a **static export** (`output: "export"` in `next.config.ts`), so `out/` is a
plain folder of HTML, CSS and JS that any static host can serve.

### GitHub Pages

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

1. Repo **Settings → Pages → Source → GitHub Actions**
2. Push to `main` — the workflow publishes to `https://<user>.github.io/<repo>/`

If the site is served from a subpath, update `SITE_URL` in `src/app/layout.tsx` and the
`loc`/`robots.txt` entries to match.

### Vercel / Netlify

Connect the repo — the default Next.js preset works without extra configuration.

---

## Notes

- `cacheComponents` and `partialPrefetching` are **off** because they enable Partial
  Prerendering, which cannot run in export mode. The site is fully static, so neither is
  needed.
- The Open Graph image is generated at build time by `generate-og.tsx` rather than served
  from a dynamic route, for the same reason. Re-run `npm run og` after editing it.
- `lucide-react` v1 removed brand icons, so the GitHub and LinkedIn marks are inline SVGs
  in `src/lib/brand-icons.tsx`.
