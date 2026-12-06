# Shweta Gore’s engineering portfolio

A responsive Next.js App Router portfolio with locally served Inter and Space Grotesk, Shweta’s supplied portrait and four source-linked engineering case studies.

## Run locally

Use Node.js 24 LTS. From this directory, run the following commands. On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`.

```sh
npm ci
npm run dev
```

Open [the local portfolio](http://localhost:3000). To serve the production build, run `npm run build` followed by `npm start`.

On this Windows OneDrive workspace, a synced build directory once caused an `EPERM` during Next.js cleanup. Stopping the local server, renaming the generated `.next` directory and building again resolved it.

## Configure the public profile

Copy `.env.example` to `.env.local` to set either optional value.

| Setting | Purpose |
| --- | --- |
| `SITE_URL` | Production origin used for Open Graph, robots.txt and the sitemap. Vercel’s production domain is detected automatically. Local development uses localhost. |
| `PORTFOLIO_EMAIL` | A professional address approved for publication. Enables email links and the validated email-draft form. |

Without an email address, visitors can copy a message draft and share it on LinkedIn. With an address, the form opens the visitor’s mail app for review and sending. The portfolio stores no visitor messages and requires no mail-service credentials.

## Update content

- **Profile, navigation, projects, skills and achievements** are defined in `lib/content.ts`. Each project has a source-grounded workflow, contribution statement and evidence links.
- **Project screenshots** are optimized copies from the original Privora and SpendSmart repositories. Log Sentinel links to the team’s sample report. ChronoNet links to its architecture figure and dashboard commit.
- **The resume** is a one-page PDF assembled from the supplied profile and verified projects. Edit `scripts/resume.html` and print to A4 PDF with browser headers and footers disabled, or replace `public/Shweta-Gore-Resume.pdf` with an approved document.
- **The portrait** is stored at `public/shweta-gore.jpg`. The photo is served responsively through Next Image.
- **Availability** is set in `app/page.tsx`. Update the displayed status when availability changes.
- **Lab entries** use native expandable sections in `components/explorers.tsx`. The documented ChronoNet recovery case cites the team project. The nine practicals are visibly labelled templates. Add authorized scope, tools, methodology, observations, findings, mitigation and redacted artifacts before publishing a completed practical.
- **Technical notes** are authored in `lib/articles.ts`. Each entry automatically gets a searchable listing and an article route. Published entries appear in the sitemap. The starter article is labelled as a sample and excluded from indexing.
- **GitHub content** is a curated repository snapshot. Edit `app/github/page.tsx` when featured repositories change. Visiting the site makes no GitHub API requests.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
npm audit
```

The request proxy sets a fresh per-request script nonce. Page responses use a restrictive Content Security Policy, and `next.config.ts` adds secure response headers. Content and terminal output render as text. Browser interactions respect reduced motion, keyboard navigation and the visitor’s selected color theme.

The final local production check covered 15 content pages, keyboard interactions, both contact modes, responsive widths from 320 to 1440 pixels, internal links and the custom 404. Automated accessibility checks reported zero violations in the tested views. Mobile Lighthouse measured performance at 91, accessibility at 100, best practices at 100 and SEO at 100. The dependency audit reported zero known vulnerabilities. LinkedIn declined automated HTTP checks for its profile URL.

## Deployment

Choose **Next.js** on Vercel and set the project root to this directory. Use the default Next.js build and runtime. Configure the public origin for a custom domain and add an approved contact address if available. Rebuild after updating environment settings. This application uses request-time CSP nonces and requires the Next.js runtime.
