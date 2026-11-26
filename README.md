# Creative Assembly AI · website

Company website built with [Astro 7](https://astro.build). Static output, no client framework.
Most pages ship no JavaScript at all; the work filters (~0.7 KB) and the contact form (~1.6 KB)
are small inline scripts.

```
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve dist/ locally
npm run check      # type-check .astro and .ts files
```

Node 22.12+ is required (Astro 7).

---

## 1. Company details: `.env`

Every company fact lives in `.env` (copy of `.env.example`). **Anything you leave empty is not
rendered**: no empty "Phone:" rows, no dead social links, no booking button without a link.

| Variable | Where it shows up |
| --- | --- |
| `SITE_URL` | Canonical URLs, sitemap, Open Graph tags |
| `COMPANY_NAME` | Header, footer, page titles, structured data |
| `COMPANY_LEGAL_NAME` | Footer copyright line, structured data |
| `COMPANY_TAGLINE` | Footer blurb and default meta description |
| `FOUNDED_YEAR` | Structured data (`foundingDate`) |
| `REGISTRATION_INFO` | Footer, after the copyright (e.g. corporate number) |
| `CERTIFICATIONS` | Footer chips. Only list partnerships you actually hold |
| `CONTACT_EMAIL` | Header menu, footer, contact page, CTA bands, form fallback |
| `PHONE` | Footer, contact page |
| `ADDRESS` | Footer, contact page (lines separated by `;`) |
| `OFFICES` | Footer column, contact page (`Tokyo, Japan; San Francisco, USA`) |
| `BOOKING_URL` | "Book a call" buttons (contact page, CTA bands, footer) |
| `RESPONSE_TIME` | "We reply within …" under the contact form |
| `CAREERS_URL` | Careers link in the footer |
| `LINKEDIN_URL`, `X_URL`, `GITHUB_URL`, `YOUTUBE_URL`, `FACEBOOK_URL`, `INSTAGRAM_URL` | Footer, contact page, structured data |
| `FORM_ENDPOINT`, `FORM_ACCESS_KEY` | Contact form delivery (see below) |
| `GA_MEASUREMENT_ID`, `PLAUSIBLE_DOMAIN` | Analytics scripts, loaded only when set |
| `GOOGLE_SITE_VERIFICATION` | Search Console meta tag |

Lists use semicolons. URLs without `https://` are fixed automatically.
None of these values are secret. On your host, add the same variables in the project's
environment settings and rebuild.

### Contact form

- **No endpoint set:** "Send brief" opens the visitor's email app with the brief pre-filled,
  addressed to `CONTACT_EMAIL`. It works today with zero setup.
- **With an endpoint:** the form posts in the background and shows a success message.
  - [Formspree](https://formspree.io): create a form, set `FORM_ENDPOINT=https://formspree.io/f/xxxxxxx`.
  - [Web3Forms](https://web3forms.com): set `FORM_ENDPOINT=https://api.web3forms.com/submit`
    and `FORM_ACCESS_KEY=<your key>`.
  - Any service that accepts a multipart POST and returns 2xx will work.

Fields sent: `name`, `email`, `company`, `region`, `interest`, `message`, `subject`
(plus `access_key` when set). A hidden honeypot field drops most bots.

---

## 2. Content

| What | File |
| --- | --- |
| Navigation | `src/config/site.ts` (`nav`) |
| The three services, offerings, "plugs into" lists | `src/data/services.ts` |
| Systems in the scrolling strip under the hero | `src/data/services.ts` (`systems`) |
| Process steps, engagement models, principles, FAQ | `src/data/process.ts` |
| Tech stack ("bill of materials") | `src/data/stack.ts` |
| Case studies | `src/content/work/*.md` |
| Team members | `src/content/team/*.md` |
| Client quotes | `src/content/testimonials/*.md` |
| Privacy policy and other legal pages | `src/content/legal/*.md` |

### Case studies (`src/content/work/`)

One Markdown file per engagement. The file name becomes the URL (`/work/<file-name>`).
The frontmatter drives the cards, the meta table, the outcome numbers and the
"how it fits together" diagram. The body holds the write-up. Useful fields:

- `client.name`: leave it out to describe the client by industry, region and size (the default).
  Add a real name **only with the client's written permission**.
- `featured: true`: shows the case on the home page (the first four are used).
- `order`: case number and sort order.
- `metrics`: up to three outcome numbers.
- `draft: true`: hides the case everywhere.

> **Before launch:** the seven case studies are sample write-ups of typical engagements.
> Rewrite them to match work you have delivered, and replace every figure in `metrics` and in
> the text with your real results.

### Sections that appear only when you add content

- **Team** (on `/how-we-work`): copy `src/content/team/example-person.md`, fill it in, set
  `draft: false`. Photos go in `src/assets/team/`.
- **Testimonials** (home and `/work`): copy `src/content/testimonials/example-quote.md`, set
  `draft: false`. Use quotes you have permission to publish.
- **Legal pages**: `src/content/legal/privacy.md` is a draft template. Review it, fill in the
  bracketed parts, set `draft: false`. It then appears at `/privacy`, in the footer, and next to
  the contact form. Add more pages (e.g. `terms.md`) the same way.

---

## 3. Brand and design

- Logo: `src/assets/brand/logo.png` (original) and `logo-reversed.png` (generated for dark
  backgrounds). Favicons, the Apple touch icon and `logo.png` for search engines are in `public/`.
- Colors, type scale and spacing: CSS variables at the top of `src/styles/global.css`.
  The palette is sampled from the logo (slate `#1c262c`, teal `#2ba89a`, paper `#f2f1ec`).
- Fonts (self-hosted, no Google requests): Archivo variable (headlines use its wide axis),
  Instrument Serif italic (accent words), IBM Plex Mono (labels). A tiny one-glyph font
  (`src/assets/fonts/ca-ampersand.woff2`) replaces Archivo's hard-to-read "&" everywhere.
- Icons: `src/components/Icon.astro` (Tabler line icons: mail, LinkedIn, phone, calendar, map pin,
  X, GitHub, YouTube…). Use `<Icon name="mail" />`; add more by pasting path data from tabler.io/icons.
- Backgrounds are static gradients only: teal glows in the heroes and dark sections, soft blends
  between tinted sections, and a faint fixed wash behind every page (`body::before` in global.css).
- Social share image: `public/og-default.png` (1200×630). Replace it with any image of the same size.
- Photos: `src/assets/photos/`. Real Unsplash photos, credited in `CREDITS.md`. Photos get a
  slate duotone treatment and turn full colour on hover.
- Motion respects `prefers-reduced-motion`. Page transitions use native cross-document view
  transitions (no JavaScript).

---

## 4. Deploy

It's a static site: build command `npm run build`, output directory `dist`.

- **Vercel / Netlify / Cloudflare Pages:** import the repository, keep the defaults Astro
  detects, add your `.env` values in the dashboard, deploy.
- Point your domain at the host and make sure `SITE_URL` matches it.

`/sitemap-index.xml` and `/robots.txt` are generated automatically.

---

## 5. Launch checklist

- [ ] Rewrite the seven case studies with your real engagements and numbers
- [ ] Fill in `.env`: legal name, address, offices, phone, booking link, socials you use
- [ ] Set `FORM_ENDPOINT` (or keep the email fallback on purpose)
- [ ] Publish a privacy policy (`src/content/legal/privacy.md`, `draft: false`)
- [ ] Add team members and client quotes if you have them
- [ ] Replace the stock workshop photo on `/how-we-work` with a real one when you can
- [ ] Set `SITE_URL` to the final domain, then add analytics and Search Console if wanted

## Project structure

```
public/                 favicons, og-default.png, logo.png, site.webmanifest
src/
  assets/brand/         logo + reversed logo
  assets/photos/        photography (alternates/ holds unused spares)
  components/           Header, Footer, HeroStack (isometric figure), WorkCard, FlowDiagram…
  config/site.ts        reads .env, normalizes values, navigation
  content/              work/, team/, testimonials/, legal/ (Markdown)
  content.config.ts     collection schemas
  data/                 services, process, stack (tech), taxonomy
  layouts/Base.astro    <head>, SEO, structured data, analytics, header/footer
  pages/                index, services, work/, tech, how-we-work, contact, 404, [legal]
  styles/global.css     design tokens and base styles
```
