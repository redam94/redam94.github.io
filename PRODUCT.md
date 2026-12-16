# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Three audiences, weighted equally (confirmed 2026-12-15):

- **Hiring teams:** recruiters and hiring managers deciding whether to interview or hire Matt.
- **Collaborators:** marketing and finance leaders and their teams who might work with Matt on measurement.
- **Practitioners:** data scientists and statisticians who read the blog and use the open-source tools.

No single audience leads; a surface that serves one must not shut out the other two.

## Product Purpose

The personal site of Matt Reda (site title: Matthew Reda), a data scientist in the New York metro area specializing in Marketing Mix Modeling, media measurement, and experimentation. It combines a portfolio, a technical blog, and an About page.

A successful visit ends in any of these (all confirmed as goals):

- the visitor gets in touch about work or collaboration;
- the visitor trusts that the methods are rigorous and honest;
- the visitor tries one of the tools (mmm-framework, Axiom, Second Brain, or another repo);
- the visitor keeps reading and comes back for new posts.

## Positioning

Matt works out why measurement sources disagree (an attribution dashboard, a model, and a holdout test giving three answers) instead of picking the one that sounds most certain, and treats the disagreement as the pointer to the real mistake. He builds the Bayesian models and geo-lift experiments that settle those arguments and explains the result in plain language to whoever has to act on it. Source: the About page copy in `src/content/pages/about.md`.

## Operating Context

- Visitors arrive at the portfolio (`/`), the blog (`/blog/`), individual posts (`/posts/...`), and the About page (`/about/`).
- The site links out to separate GitHub Pages project sites under `https://redam94.github.io/<repo>/`, listed in `src/data/githubPages.ts`, and to GitHub repositories.
- Posts are long-form technical writing with math (KaTeX), code, and build-time SVG figures.

## Capabilities and Constraints

- Astro 6 with Tailwind 4, MDX, KaTeX, and Pagefind search; deployed to GitHub Pages. Build: `pnpm build` (runs `astro check`, `astro build`, then Pagefind).
- The portfolio home page is a standalone static file, `public/index.html` with `public/portfolio/site.css`, separate from the Astro layouts.
- Site-wide settings (title, description, socials) live in `astro-paper.config.ts`.
- Open: the site title and config say "Matthew Reda"; the About page introduces "Matt Reda". Which name leads where is undecided.

## Brand Commitments

Permanent rules for all future work (confirmed 2026-12-15):

- **No client details:** never name clients or add client metrics or testimonials.
- **No em dashes:** never use em dashes in site copy.
- **No Epoch Lag:** never mention Epoch Lag anywhere on the site.

Contact: GitHub `https://github.com/redam94`, email `mattreda@mattreda.pro`, LinkedIn `https://www.linkedin.com/in/matthew-reda/`.

## Evidence on Hand

- About page copy: `src/content/pages/about.md`.
- Blog posts: `src/content/posts/` (42 files at init).
- Live project documentation sites: `src/data/githubPages.ts`.
- Portfolio project descriptions and experience: `public/index.html`.
- Absent and not to be fabricated: client names, client metrics, testimonials.

## Product Principles

1. Rigor people can follow: every claim should be something a reader can follow, question, and use.
2. Show the work: public repositories, interactive explainers, and posts are the proof, not assertions about them.
3. Serve all three audiences: a hiring manager, a marketing leader, and a fellow statistician should each find their way in.
4. Honest about limits: say what the data supports and what it does not.

## Accessibility & Inclusion

Established during the About page rewrite (2026-12-15): proper heading hierarchy, sufficient contrast, visible focus states on links, meaningful link text, no horizontal scroll on mobile, and a comfortable reading measure (roughly 60 to 75 characters) on desktop.
