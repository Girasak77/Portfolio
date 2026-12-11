# Portfolio Website

Bilingual (EN / TH) static portfolio built with Astro and Tailwind CSS, deployed to GitHub Pages at
https://girasak77.github.io/Portfolio/ by `.github/workflows/static.yml`.

## Where to edit content

Content is separated from UI. Edit the data files — the pages and components render from them.

```text
src/
├── data/
│   ├── profile.ts      # name, role, intro, about text, availability, email, social links, resumeFile
│   ├── skills.ts       # skill groups split into core (proven in projects) / additional
│   ├── experience.ts   # internship + independent development
│   ├── education.ts
│   ├── projects.ts     # featured projects (add a new object to add a card)
│   └── services.ts     # freelance services
├── i18n/
│   ├── en.ts / th.ts   # UI labels; th.ts is type-checked against en.ts
│   └── utils.ts        # Lang type, Localized<T>, localizedPath() (respects BASE_URL)
├── assets/             # images optimized at build time (astro:assets)
├── components/
│   ├── sections/       # Hero, About (+skills, education), Experience, Projects, Services, Contact
│   ├── ProjectCard.astro, ContactForm.astro, SectionHeading.astro, Icon.astro
├── layouts/BaseLayout.astro   # SEO / Open Graph / hreflang, header nav, language switch, footer
└── pages/              # / and /th/ (one-page home) + /about, /portfolio, /contact; /blog redirects home
```

- Bilingual text uses `{ en: "...", th: "..." }` next to each other, so both languages are updated in one place.
- Optional links (`repoUrl`, `demoUrl`, `resumeFile`, LinkedIn, Fastwork) are hidden until a real value is set.
- Project screenshots: put a real image in `src/assets/` and set `image` on the project.
- Resume: put the PDF in `public/` and set `profile.resumeFile` (e.g. `"resume.pdf"`).

## Site settings (`src/data/site.ts`)

- **Contact form** — paste a free Web3Forms access key (https://web3forms.com, sign up with the inbox that should receive messages) into `contactForm.web3formsAccessKey`. With a key the form sends messages directly; without one it opens the visitor's email app (mailto). The key is public by design.
- **Analytics** — set `analytics.cloudflareToken` (Cloudflare Web Analytics, add the site as "JS snippet" and copy the token) *or* `analytics.goatcounterCode` (the `CODE` in `CODE.goatcounter.com`). Scripts load only in production builds.
- **Custom domain** — change `site.url`, plus `site` and `base` in `astro.config.mjs` (`base: "/"` for a domain root), and add `public/CNAME`.

## Resume page

`/resume/` and `/th/resume/` are built from the same data files and print cleanly to an A4 PDF (browser Print → Save as PDF). If you add a real PDF, set `profile.resumeFile` and the Hero button links to it instead.

## Share images (Open Graph)

PNG cards live in `public/og/` (`default-{en,th}.png` and `{slug}-{en,th}.png`). After changing a project name or summary, regenerate them:

```bash
npm i -D playwright-core   # one time
npm run dev                # in another terminal
node scripts/generate-og.mjs [http://localhost:4321/Portfolio/]
```

The templates are at `/og/<card>/` in dev only; they are not part of the production build.

## Commands

```powershell
npm install
npm run dev      # http://localhost:4321/Portfolio/
npm run build    # astro check + static build into dist/
npm run preview
```
