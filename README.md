# Kisha Lozada — Software Engineer Portfolio

**Live site → [kmalzd.github.io/kishalozada.com](https://kmalzd.github.io/kishalozada.com/)**

I'm a software engineer with 5+ years of experience building web applications, from early-stage startups to consumer platforms serving 150K+ daily users. This repository is the source for my portfolio. I designed and built it from scratch, and it's a small example of how I like to work: accessible, fast, and easy to maintain.

| | |
| --- | --- |
| **Resume** | [resume.pdf](public/resume.pdf) |
| **LinkedIn** | [in/kishalozada](https://www.linkedin.com/in/kishalozada) |
| **Status** | Open to software engineering roles: remote, hybrid, or NYC |

---

## About the site

The design is a terminal window. A sticky sidebar holds who I am and how to reach me, and each section of the portfolio (about, experience, skills, projects, contact) is a tab in the terminal.

## What it shows about how I work

- **Accessibility first.** The tabs follow the WAI-ARIA tabs pattern (arrow-key navigation, `aria-selected`, labelled tab panels). There's a skip link and visible focus states, and the typing and pulse animations turn off for visitors who set *prefers-reduced-motion*. Text colors were checked against WCAG AA contrast ratios in both themes.
- **Performance by default.** The site is fully static. There's no UI framework in the browser: the only JavaScript is a few small scripts for the tabs, the theme toggle, and a typing effect. Fonts are self-hosted, and icons are inline SVGs.
- **Progressive enhancement.** With JavaScript off, every section is still readable and every link still works.
- **Content separate from code.** All résumé content lives in one typed file ([`src/data/resume.ts`](src/data/resume.ts)), so updating a job or skill never means touching markup.
- **Small, single-purpose components.** `Terminal`, `Pane`, `Sidebar` and `Icon` are reusable building blocks, and each section is its own component.
- **Thoughtful details.**
  - Light and dark themes follow the visitor's system setting and remember their choice.
  - Each tab can be linked directly, for example [`/#experience`](https://kmalzd.github.io/kishalozada.com/#experience).
  - The email address is put together in the browser to cut down on scraping.
  - The layout is responsive from 360px up.
- **Automated deploys.** Every push to `main` builds and publishes the site through GitHub Actions.

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | [Astro](https://astro.build) (static output) |
| Language | TypeScript (strict) |
| Styling | Scoped CSS with custom properties, no CSS framework |
| Fonts | Inter and JetBrains Mono via Fontsource (self-hosted) |
| Icons | Inline SVG (Tabler Icons, MIT) |
| Hosting / CI | GitHub Pages and GitHub Actions |

## Project structure

```
src/
├── data/resume.ts        # All site content: profile, experience, skills, education
├── components/
│   ├── Sidebar.astro     # Name, title, status, social icons, theme toggle
│   ├── Terminal.astro    # Terminal window, accessible tabs, deep linking
│   ├── Pane.astro        # One tab's content with its shell prompt
│   ├── About.astro, Experience.astro, Skills.astro, Projects.astro, Contact.astro
│   └── Icon.astro        # Inline SVG icon set
├── layouts/Base.astro    # <head>, SEO and Open Graph tags, theme bootstrapping
├── pages/                # index and 404
└── styles/global.css     # Color palette, typography, layout
```

## Run it locally

Requires Node.js 18.20 or newer.

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Deployment

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which builds the site and publishes it to GitHub Pages. For now it is served at **kmalzd.github.io/kishalozada.com**, set by `site` and `base` in [`astro.config.mjs`](astro.config.mjs). To move to the custom domain **kishalozada.com**, set `site` to `https://kishalozada.com`, remove `base`, and add `public/CNAME` containing the domain.

<details>
<summary>DNS setup for the custom domain</summary>

At the domain registrar:

| Type | Host | Value |
| --- | --- | --- |
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `kmalzd.github.io` |

Then, in the repo's **Settings → Pages**, set the custom domain to `kishalozada.com` and turn on **Enforce HTTPS** once the certificate is issued.

</details>

## Credits

The color palette is from [Coolors](https://coolors.co/palette/f5e3e0-e8b4bc-d282a6-6e4555-3a3238). The icons are from [Tabler Icons](https://tabler.io/icons) (MIT). The layout was inspired by the portfolios of [Brittany Chiang](https://brittanychiang.com) and [Kristina Lagasca](https://kristinalagasca.com).
