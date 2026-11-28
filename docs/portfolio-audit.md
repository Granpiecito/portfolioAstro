# Portfolio Audit — ljean.is-a.dev

**Date:** 2026-11-13 · **Scope:** live site (EN `/`, ES `/es`), full source of this repo, public GitHub profile, CV PDFs.
**Stack observed:** Astro 4.16 static build, Tailwind 3, deployed on Vercel. One page per locale, no client framework, about 1 KB of inline JS.

> **Method and limits.** I read every source file, fetched the production HTML and headers, measured the page in a real browser (desktop and 375 px mobile), checked GitHub through its public API and pulled metadata from the CV PDFs. The PageSpeed Insights API was over its daily quota, so I have no Lighthouse scores. Run `pagespeed.web.dev` yourself and compare with the numbers below. LinkedIn needs a login, so I could not audit it. I did not run Google searches on your name, because that sends your personal data to a third party. Section 3 explains how to measure branded search yourself with Search Console.

---

## TL;DR — the 10 things that matter most

1. **Your full name "Leroy Jeanpierre Perryman Alemán" never appears as text on the site.** "Jeanpierre" shows up only inside the CV filenames, and "Alemán" only in the LinkedIn link label. The `<title>` says "JeanDev", a brand nobody searches for. This is the biggest obstacle to ranking for your name.
2. **There is no SEO infrastructure.** No canonical, no hreflang, no Open Graph or Twitter cards, no JSON-LD, `robots.txt` is a 404 and `sitemap.xml` is a 404. EN and ES share an identical title, and `/es` and `/es/` both return 200 (duplicate URLs).
3. **The contact form is broken.** There is no `<form>` element, no `action`, no `name` attributes and no submit handler. "Send message →" does nothing. A recruiter who fills it in loses the message and thinks you never replied.
4. **The CV PDFs list another person as Author** ("Banumathi Shinde", inherited from a Word template) and have no Title. Google indexes PDFs, and ATS tools and PDF viewers show this field.
5. **The site has no Experience section.** TiCloud, Ecotec and MEFCCA, your actual employment history, appear only as unlabeled project cards. TiCloud is never named. Recruiters scan for company, role, dates and impact, and that information is missing.
6. **The claims contradict each other.** The About copy says "over a year of experience", the stat card says "3+ Year of exp.", and the other two stats are "100% Open to work" and "∞ Passion". Inconsistent numbers cost credibility with technical recruiters.
7. **The design follows the default "AI developer portfolio" template:** near-black navy, neon cyan, glassmorphism, dotted grid, `// section` labels, a `<JeanDev />` logo, a pulsing "Available" badge and CSS-drawn fake UI mockups in place of real screenshots. It looks competent, but it is easy to forget.
8. **Internify, your main achievement, gets the same weight as a hackathon app.** Card #1 is the portfolio site itself. Internify's "GitHub" button points to your profile root, even though the public repo `InternifyU-Laravel` exists.
9. **There are accessibility bugs in the mobile menu.** When closed, it uses `opacity:0` and the links stay keyboard-focusable. It has no `aria-expanded` and no Esc-to-close. All `.reveal` content stays invisible without JS, and `prefers-reduced-motion` is not respected.
10. **There are 34 third-party image requests to `cdn.jsdelivr.net/...@latest`** (72 `<img>` tags, none with width, height or `loading="lazy"`), plus render-blocking Google Fonts. The site is small, so this is not a disaster, but these are the only real performance costs and they are easy to remove.

---

## 1. Visual Design & UI/UX

### What works
- The hierarchy is clean and readable, and the content width is sensible (`max-w-5xl`).
- Body text contrast passes: `--muted #7a8899` on `#080c10` gives **5.43:1** (WCAG AA). The cyan accent gives 14:1.
- Measured CLS was **0.000**. The hero entrance animation is short and tasteful.
- Fluid typography with `clamp()` and a sensible mobile breakpoint.

### Problems

| # | Finding | Where |
|---|---|---|
| D1 | **Generic aesthetic.** Every visual token (neon teal on navy, glass cards, radial blobs, dot grid, mono `// labels`, `< Name />` logo, pulse dot) is the 2024–26 template default. Nothing says *Leroy*. | `global.css`, all components |
| D2 | **Fake project previews.** `ProjectCard.astro` draws skeleton bars, fake browser chrome and fake URLs like `whatsapp-ai-bot.dev` and `sime.dev`, which don't exist. A reviewer reads this as "no real product to show". Real screenshots, or architecture diagrams for confidential client work, are far stronger evidence. | `ProjectCard.astro:44-162` |
| D3 | **No photo.** No headshot anywhere. Recruiters and clients trust a face, and it is also the `image` for Person schema and the OG card. | — |
| D4 | **Mobile hero is too long.** At 375 px the bio runs about 9 lines and pushes the CTAs to the fold. The 4-sentence bio is a paragraph, not a hero line. | `hero.astro:35-38`, `data.ts:371` |
| D5 | **No CV download in the mobile header.** The CV only appears inside the burger menu. On desktop it is a muted secondary button with the same weight as "ES". | `navbar.astro:48` |
| D6 | **Flat project grid.** 8 identical cards in 3 columns, with no featured project and no ordering by importance. On mobile that is about 8 screen-heights of identical cards. | `projects.astro`, `data.ts` |
| D7 | **The skills wall is noise.** 33 chips include Yarn, PNPM, Bun, Composer, HTML5 (listed **twice**), "Git Actions", and a "Git" chip that uses the **GitLab** logo. React Native, REST APIs and web scraping are in your core stack but missing. A flat list hides your actual strengths (Laravel / DB / automation). | `data.ts:236-365` |
| D8 | **Emoji as UI icons** (✉️ 🐙 💼 🎓 🤖). They render differently on each OS and read as casual. | `contact.astro`, `data.ts` |
| D9 | **Blank content while scrolling.** The `.reveal` sections start at `opacity:0`. A fast scroll (or a screenshot tool or slow device) shows empty dark screens. I reproduced this on mobile. | `global.css:143`, `Layout.astro:34` |
| D10 | **Hover-only affordances via inline `onmouseover`.** Keyboard focus never gets the same styling, and inline handlers block a strict CSP. | `tech.astro:28`, `ProjectCard.astro:181` |
| D11 | **No light theme.** Optional, but `prefers-color-scheme` support is cheap with your token setup. | `global.css:6` |

### Proposed visual direction — "systems blueprint"
Your differentiator is that you build complete systems, with databases, integrations and automation, for real organizations. Make the visuals prove that, rather than signal "developer":

- **A signature element: architecture diagrams.** Each case study gets a small inline-SVG flow diagram, for example *WhatsApp → Evolution API → n8n → Redis session buffer → RAG (Qdrant) → PDF report / human escalation*. Nobody else's portfolio has your diagrams. They work for confidential client projects where screenshots are not allowed, and they show systems thinking directly.
- **Palette:** a warm off-black (`#0f0f0e`) and a paper light mode (`#f6f5f1`), with **one** accent used sparingly for links and highlights, plus a muted secondary. Drop the glow shadows, glass blur and gradient blobs.
- **Type:** keep a grotesk for UI (Inter is fine, or switch to Geist or IBM Plex Sans) and keep a mono, but reserve the mono for real technical data (stack, dates, metrics), not decorative labels. Optionally use a display face for the name only.
- **Layout:** a recruiter-first structure. Name, role and a one-line value prop. Then **Experience** (timeline). Then **Featured project (Internify)**, large. Then 3–4 selected projects. Then skills grouped by domain. Then contact. Brittany Chiang's two-column layout, with a sticky identity column and scrolling content, is a good structural reference on desktop.
- **Motion:** one subtle entrance and real hover and focus states. Respect reduced motion. No pulsing badge.

---

## 2. Performance & Technical

### Measured (Chrome, production, this session)
| Metric | Value | Note |
|---|---|---|
| TTFB | 106–498 ms | Vercel `iad1`. HTML `max-age=0, must-revalidate` (correct for HTML) |
| DOMContentLoaded (warm) | 675 ms | |
| FCP (cold, first visit) | ~8.5 s | **Unreliable**: background pane on a cold connection. Re-test in PSI |
| CLS | 0.000 | Good |
| DOM nodes | 610 | Fine (< 800) |
| HTML | 91.7 KB raw / ~9 KB brotli | Large raw size comes from repeated inline styles in the mockup previews |
| CSS | 4.4 KB br, `immutable` 1-year cache | Good |
| JS | ~1 KB inline module | Excellent — no hydration cost |
| Third-party | **34 requests / ~79 KB to jsdelivr**, 1 Google Fonts CSS (+ woff2 files) | The only real cost |

The architecture is correct for a portfolio: static Astro with no framework runtime, so **don't rewrite it**. The issues are all small:

| # | Problem | Fix | Impact | Effort |
|---|---|---|---|---|
| P1 | 34 icon requests to a third-party CDN, pinned to `@latest` (mutable, short CDN cache, extra DNS + TLS, breaks if devicon renames a file) | Download the ~25 SVGs once into `src/icons/` and inline them (Astro imports SVG as components in v5, or use `?raw` + `set:html` in v4). Zero requests and no layout shift risk. | Medium (LCP/FCP on mobile 3G, robustness) | Low |
| P2 | Render-blocking Google Fonts: 2 families, 7 weights including unused 300 | Self-host with `@fontsource-variable/inter` + `@fontsource/jetbrains-mono` (one variable file), `font-display: swap`, preload the Inter woff2. Drop the 300 weight. | Medium (removes a blocking cross-origin request) | Low |
| P3 | 72 `<img>` without `width`/`height`/`loading`/`decoding` | Moot if P1 inlines them. Otherwise add `width="20" height="20" loading="lazy" decoding="async"` | Low | Low |
| P4 | `backdrop-filter: blur(20px)` on every card and the navbar | Glass blur over a nearly-flat background is invisible but costs paint/compositing on low-end Android. Remove it from cards and keep it on the navbar only. | Low–Medium (INP/scroll smoothness on low-end mobile) | Low |
| P5 | Content hidden until JS runs (`.reveal { opacity:0 }`) | Gate the hidden state on JS: `<html class="no-js">` swapped to `js` inline in `<head>`, CSS `.js .reveal:not(.visible){…}`; plus `@media (prefers-reduced-motion: reduce)` disables it | Robustness + a11y | Low |
| P6 | Future screenshots | Use `astro:assets` `<Image>` / `<Picture>` → AVIF/WebP, responsive `srcset`, intrinsic dimensions, lazy below fold | Prevents a regression when real images are added | Low |
| P7 | Two lockfiles (`bun.lock` + `package-lock.json`) | Keep one (whichever Vercel uses) so builds are reproducible | Hygiene | Trivial |
| P8 | `@astrojs/check` & `typescript` in `dependencies` | Move to `devDependencies` | Hygiene | Trivial |
| P9 | Astro 4.16 | Upgrading to Astro 5 is **optional**. You'd gain native SVG components and the fonts API, but nothing is broken. Do it later, separately. | Low | Medium |

### Accessibility & semantics
| # | Problem | Where |
|---|---|---|
| A1 | When closed, the mobile menu (`opacity:0; pointer-events:none`) leaves its 6 links **in the tab order**. Keyboard and screen-reader users land on invisible links. Use `hidden`/`inert` or `visibility:hidden`. | `navbar.astro:81-97` |
| A2 | Burger has no `aria-expanded`/`aria-controls`. There is no Esc to close and no focus return. | `navbar.astro:72`, script `:137` |
| A3 | Form labels are not associated (`<label>` without `for`, inputs without `id`/`name`/`required`/`autocomplete`). | `contact.astro:62-79` |
| A4 | Tech chips: `alt={tech.name}` + visible name means each one is announced twice. Use `alt=""`. | `tech.astro:31` |
| A5 | No skip link. `<main>` has no `id`. | `Layout.astro` |
| A6 | No `prefers-reduced-motion` handling (reveal, fadeUp, pulse, hover translate). | `global.css` |
| A7 | Language toggle "ES" has no accessible label or `hreflang`/`lang` attributes. | `navbar.astro:39` |
| A8 | Vercel's plain-text 404 page. Add `src/pages/404.astro` with navigation back. | — |

---

## 3. Technical SEO & Google Visibility

### Current state (production HTML)
| Item | Status |
|---|---|
| `<title>` | `JeanDev — Full Stack Developer`, the **same on EN and ES**, and it lacks your name |
| Meta description | "Portfolio of Leroy Perryman…", the same on EN and ES (and in English on the Spanish page) |
| Full name in visible text | **Absent.** H1 = "Hi, I'm Leroy Perryman / Full Stack Developer" |
| Canonical | none |
| hreflang | none (EN/ES are unlinked duplicates in Google's eyes) |
| `/es` vs `/es/` | both 200, so there are two URLs for one page |
| robots.txt | 404 |
| sitemap | 404 (`astro.config.mjs` has no `site` or sitemap integration) |
| Open Graph / Twitter | none. LinkedIn and WhatsApp shares show a bare URL with no image |
| JSON-LD | none |
| Headings | 1×H1, 4×H2, 9×H3, structurally OK, but the H2s are generic ("My stack", "Things I've built") |
| Favicon | SVG only. No PNG fallback or `apple-touch-icon` |
| CV PDF metadata | Author = "Banumathi Shinde", no Title |

### Entity consistency (how Google connects "you" across the web)
| Surface | Name shown | Positioning |
|---|---|---|
| Portfolio | "Leroy Perryman" / "JeanDev" | Full Stack Developer |
| GitHub `Granpiecito` | "Leroy Jeanpierre Perryman" | **"Ethical Hacker, Developer"**, no location |
| LinkedIn slug | `leroy-perryman-aleman` | (not audited) |
| CV filename | `Leroy-Jeanpierre-Perryman` | |
| CV PDF author | **someone else** | |

These are four variants with three different positionings. Pick **one canonical form**, `Leroy Jeanpierre Perryman Alemán`, and use it verbatim as the first mention everywhere: site H1, `<title>`, JSON-LD `name`, GitHub name, LinkedIn name, CV header, CV PDF Author/Title. Use "Leroy Perryman" as the short form and list the other variants as `alternateName` in the schema.

### Recommended `<head>` for `/` (EN)
```html
<title>Leroy Jeanpierre Perryman Alemán — Fullstack Developer</title>
<meta name="description" content="Leroy Jeanpierre Perryman Alemán is a Systems Engineer and fullstack developer building Laravel applications, REST APIs, PostgreSQL databases and n8n automations.">
<link rel="canonical" href="https://ljean.is-a.dev/">
<link rel="alternate" hreflang="en" href="https://ljean.is-a.dev/">
<link rel="alternate" hreflang="es" href="https://ljean.is-a.dev/es/">
<link rel="alternate" hreflang="x-default" href="https://ljean.is-a.dev/">
<meta property="og:type" content="profile">
<meta property="og:title" content="Leroy Jeanpierre Perryman Alemán — Fullstack Developer">
<meta property="og:description" content="Laravel, REST APIs, PostgreSQL and workflow automation. Projects, experience and CV.">
<meta property="og:url" content="https://ljean.is-a.dev/">
<meta property="og:image" content="https://ljean.is-a.dev/og.png"> <!-- 1200×630 -->
<meta property="og:locale" content="en_US"><meta property="og:locale:alternate" content="es_NI">
<meta property="profile:first_name" content="Leroy Jeanpierre">
<meta property="profile:last_name" content="Perryman Alemán">
<meta name="twitter:card" content="summary_large_image">
```
ES (`/es/`): `Leroy Jeanpierre Perryman Alemán — Desarrollador Fullstack`, with a Spanish description, its own self-referencing canonical and the same hreflang pair.

### Recommended JSON-LD (one `@graph`, in `Layout.astro`)
```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://ljean.is-a.dev/#website",
      "url": "https://ljean.is-a.dev/",
      "name": "Leroy Jeanpierre Perryman Alemán",
      "inLanguage": ["en", "es"],
      "publisher": { "@id": "https://ljean.is-a.dev/#person" }
    },
    {
      "@type": "ProfilePage",
      "@id": "https://ljean.is-a.dev/#profilepage",
      "url": "https://ljean.is-a.dev/",
      "isPartOf": { "@id": "https://ljean.is-a.dev/#website" },
      "mainEntity": { "@id": "https://ljean.is-a.dev/#person" },
      "dateModified": "<build date>"
    },
    {
      "@type": "Person",
      "@id": "https://ljean.is-a.dev/#person",
      "name": "Leroy Jeanpierre Perryman Alemán",
      "givenName": "Leroy Jeanpierre",
      "familyName": "Perryman Alemán",
      "alternateName": ["Leroy Perryman Alemán", "Leroy Jeanpierre Perryman", "Leroy Perryman", "JeanDev"],
      "jobTitle": "Fullstack Developer",
      "description": "Systems Engineer and fullstack developer specializing in Laravel, REST APIs, databases and workflow automation.",
      "url": "https://ljean.is-a.dev/",
      "image": "https://ljean.is-a.dev/leroy-perryman.jpg",
      "sameAs": [
        "https://github.com/Granpiecito",
        "https://www.linkedin.com/in/leroy-perryman-aleman/"
      ],
      "knowsAbout": ["PHP", "Laravel", "Filament", "MySQL", "PostgreSQL", "Redis", "REST APIs", "TypeScript", "Tailwind CSS", "n8n", "Workflow automation", "Python", "Web scraping", "React Native"],
      "knowsLanguage": ["es", "en"],
      "address": { "@type": "PostalAddress", "addressCountry": "NI" },
      "alumniOf": { "@type": "CollegeOrUniversity", "name": "<your university — confirm>" }
    }
  ]
}
```
Only include facts that are true and visible on the page. Google ignores, and can penalize, markup that the visible content does not support. Validate with Google's Rich Results Test and validator.schema.org.

### Infrastructure changes
- `astro.config.mjs`: `site: "https://ljean.is-a.dev"`, `trailingSlash: "always"` (or `"never"`, but pick one), and add `@astrojs/sitemap` with `i18n: { defaultLocale: "en", locales: { en: "en", es: "es" } }` so the sitemap emits hreflang alternates.
- `vercel.json` with `{ "trailingSlash": true }`, so the non-canonical form 308-redirects.
- `public/robots.txt`:
  ```
  User-agent: *
  Allow: /
  Sitemap: https://ljean.is-a.dev/sitemap-index.xml
  ```
- **Indexable depth.** A one-page site gives Google exactly 2 URLs. Add `/projects/internify/` (and 2–3 more case studies) and `/es/proyectos/internify/`. Each one is a page that says "Leroy Jeanpierre Perryman Alemán built X with Laravel/Filament", has its own title and description, and links back to the home page. That creates more association between your name, your profession and your work, and more surface for long-tail queries ("Internify Laravel", "n8n WhatsApp chatbot Redis").
- Image alt text: when you add a photo, use `alt="Leroy Jeanpierre Perryman Alemán, fullstack developer"`. For screenshots, describe the screen ("Internify admin dashboard showing internship applications by status"). Keep `alt=""` for decorative icons.
- Rename the files to `leroy-jeanpierre-perryman-aleman-cv-en.pdf` (lowercase, hyphens, full name) and set the PDF Title and Author metadata.

### Off-site entity strategy (what you control)
1. **LinkedIn:** set the headline to the same role line as the site, put the portfolio URL in Contact info → Website and in **Featured**, and use the full name, including Jeanpierre if you use it professionally.
2. **GitHub:** set the name to `Leroy Jeanpierre Perryman Alemán`, change the bio to match the site's role line (drop "Ethical Hacker" unless security is a stated pillar), set the location, keep `blog` = portfolio, and write a profile README with a 3-line intro and links. Pin `InternifyU-Laravel`, `SIME` and `portfolioAstro`, and give every pinned repo a description and homepage.
3. **Backlinks from your own work:** a "Developed by Leroy Jeanpierre Perryman Alemán" footer link on **internify.institute** and the Internify landing page. These are probably the strongest, most relevant links you can get.
4. **One or two written posts** (dev.to, Hashnode or a `/notes` section on the site), for example "How I buffered WhatsApp messages per session with n8n + Redis". Use a byline with your full name and a link to the portfolio.
5. **Bing Webmaster Tools** (import from Search Console in one click). Bing feeds ChatGPT search and Copilot, which recruiters increasingly use.

### Google Search Console — step by step
1. Go to search.google.com/search-console → **Add property → URL prefix** → `https://ljean.is-a.dev/`. A "Domain" property needs a DNS TXT record. is-a.dev supports TXT records through a PR to their repo, but URL-prefix is simpler.
2. Verify with **HTML tag**: Search Console gives you `<meta name="google-site-verification" content="…">`. Add it to `Layout.astro`, deploy, then click Verify.
3. **Sitemaps** → submit `sitemap-index.xml`.
4. **URL Inspection** → inspect `https://ljean.is-a.dev/` → "Test live URL" (check that the rendered HTML contains your full name and the JSON-LD) → **Request indexing**. Repeat for `/es/` and each case study.
5. Monitor in **Performance → Search results** → add a filter *Query contains* `perryman` (then `leroy`, `jeanpierre`). Track impressions, average position and CTR weekly. **Pages → Indexing** shows whether pages are excluded and why.
6. Re-check the **Enhancements** tab for structured-data errors after each deploy.

### Realistic expectations
- **"Leroy Jeanpierre Perryman Alemán" (exact full name):** the string is distinctive, so with the fixes above and consistent profiles, owning the top results (portfolio + LinkedIn + GitHub) is realistic within weeks of re-indexing. LinkedIn will often outrank your own site because of its domain authority. That's fine: both are you.
- **"Leroy Perryman developer", "Leroy Alemán fullstack developer":** partial-name queries compete with anyone else who shares the name. Your content and backlinks decide these over months, not days.
- **Out of your control:** knowledge panels, exact positions and how quickly Google re-crawls. No one can guarantee #1. Typical timelines: indexing in days to 2 weeks, ranking stabilizing in 1–3 months.
- **Optional, honest note on the domain:** `is-a.dev` is a free community subdomain. It indexes fine, but you don't control the parent domain's reputation or longevity. A name domain such as `leroyperryman.dev` (about $12/yr) is a modest brand and trust gain, not a ranking requirement. If you switch, 301-redirect everything and add the new property in Search Console.

---

## 4. Personal Branding & Positioning

### Evaluation of the current messaging
- **Headline "Full Stack Developer":** accurate but undifferentiated. It does not say what kind of problems you solve.
- **Hero bio:** too long for a hero, and it relies on unverifiable adjectives ("scalable architectures", "real-world impact", "passionate about"). Recruiters skip adjectives and look for nouns: systems, companies, numbers.
- **About ("Developer. Problem solver. Always learning."):** a cliché triple that could be on any portfolio. "From web apps to ethical hacking" dilutes the fullstack and automation positioning (the same problem as the GitHub bio).
- **Stats:** "3+ years" contradicts "over a year". "100%" and "∞" are filler. **Remove them or replace them with verifiable facts.**
- **Experience:** missing entirely.
- **Projects:** descriptions list features, not *problem → what you built → result*. The best material is buried: the WhatsApp system is genuinely impressive (session buffering, RAG, coverage checks by coordinates, PDF generation, human escalation), and the Ecotec ETL from Great Plains is real data-engineering work.

### Positioning statement (proposal)
> **Fullstack developer who builds complete business systems — databases, APIs, admin panels and automations — with Laravel, PostgreSQL and n8n.**

It is honest at your level, specific, and maps directly onto Internify, TiCloud, Ecotec and MEFCCA.

---

## 5. Content & Conversion

### Conversion audit
| Goal | Current | Issue |
|---|---|---|
| View projects | Hero CTA "View my work" | OK, but the first card is the portfolio itself |
| GitHub | Only in contact + per-card links | No header or hero link. Internify links to the profile root, not the repo |
| LinkedIn | Only in the contact section | Not in the hero or footer |
| Download CV | Desktop header (muted); mobile hidden in the menu | Low prominence; PDF metadata wrong |
| Contact | Broken form + mailto | **The form silently drops messages** |
| Footer | "© JeanDev · Crafted with ♥ using Astro" | Wasted: no name, no links, no email |

### Contact form decision
Choose one approach:
- **(a) Remove the form**, recommended for now: a large `mailto:` button, a "copy email" button, and LinkedIn. Zero maintenance, nothing can break.
- **(b) Keep the form** and post it to a static form endpoint (Formspree or Web3Forms). Free tier, a plain `<form action method="POST">` with no JS needed, plus a honeypot field for spam.
- (c) A Vercel serverless function + Resend. More control, more moving parts, which is overkill here.

### Copy rewrites (EN — concise, no inflated claims)

**Hero**
> <small>Fullstack Developer · Systems Engineer</small>
> # Leroy Jeanpierre Perryman Alemán
> I build complete web systems — from database design and REST APIs to admin panels and workflow automations — for companies and public institutions.
> **[View projects]** **[Download CV]** · GitHub · LinkedIn

**About**
> I'm a Systems Engineer who likes owning the whole problem: understanding how a business actually works, modelling the data, and shipping the application and integrations around it.
>
> Most of my work is in **Laravel, Filament and PostgreSQL/MySQL**, with **n8n, Redis and Python** for automation, ETL and scraping. I've built an internship-management platform used by university students, a production WhatsApp assistant with AI and human hand-off, and inventory systems fed by ERP data.
>
> I'm open to full-time roles (remote or on-site) and freelance projects.

(Only keep "used by university students" if it is true. If you have numbers, such as students, companies, messages per day or hours saved, they beat any adjective.)

**Experience (format)**
> **TiCloud** — Fullstack / Automation Developer · *MMM YYYY – Present*
> - Built a production WhatsApp assistant with n8n, Redis and PostgreSQL: per-session message buffering, customer and debt validation, coverage checks by GPS coordinates, RAG over a Qdrant vector DB, PDF reports and escalation to human agents.
>
> **Ecotec Nicaragua** — Software Developer · *dates*
> - Built a Laravel + Filament inventory system for multiple branches; automated ETL from Microsoft Dynamics GP (Great Plains) with Python/SQL; branch capacity and sales reporting.
>
> **MEFCCA** — Software Developer · *dates*
> - Developed SIME, a monitoring system for entrepreneurs in a government program (Laravel, Livewire, role-based access, reporting), and two public interactive maps.

**Project card formula:** *One-line outcome* → *What I built* (2 lines) → *Stack* → links. Example (Internify):
> **Internify — internship management platform** *(featured)*
> Digitizes the university internship process end to end: student authentication against the university, company offers, applications and progress tracking.
> Laravel · Filament · MySQL · React Native · Firebase — **[Live]** **[Code]** **[Case study]**

**Contact**
> ## Let's build something
> I'm available for full-time roles and freelance projects. The fastest way to reach me is email — I usually reply within 24 hours.
> **[jeanpierresperrymanaleman@gmail.com]** [Copy] · LinkedIn · GitHub · CV

### Spanish version
**Keep it.** Nicaraguan, Central American and LATAM employers, plus US companies hiring nearshore, value bilingual developers, and the ES page can rank for Spanish queries ("desarrollador Laravel Nicaragua"). But it needs (1) hreflang and its own title and description, (2) proofreading. Current errors in `data.ts`: "practicas" → prácticas, "Great plans" → Great Plains, "sus sistema" → su sistema, "analiticas" → analíticas, "PDFy" → PDF y, "Iteractivo" → Interactivo, "Zoologicos" → Zoológicos. In `i18n`: "Contactame" → Contáctame. Also mention "English: professional working proficiency" (or your real level) on the EN page, because that is what international recruiters look for.

**Other data fixes:** normalize tag casing (`Php` → PHP, `Json` → JSON, `Html` → HTML, `ReactNative` → React Native). Ecotec EN uses "Microsoft Great Plains"; the current product name is Microsoft Dynamics GP.

---

## 6. Competitive Benchmarking

These are well-known, long-standing developer sites. Check their current versions, since designs change.

| Site | What makes it effective | Pattern to borrow (not copy) |
|---|---|---|
| **brittanychiang.com** | Two-column layout: a sticky identity column (name, role, one-liner, nav, socials) and a scrolling column of About → Experience → Projects. Experience entries show dates, role, company, impact bullets and tech chips. Fully keyboard-accessible. Also offers an "archive" table of all projects. | **Experience-first IA** for recruiters. Selected projects up front, everything else in an archive table. |
| **leerob.com** (Lee Robinson) | Extreme restraint: text, a few links, fast. Writing does the SEO work, with many indexable pages tied to one name. | A **notes/writing** section as the long-term engine for name + topic association. |
| **joshwcomeau.com** | Strong personality through a handful of crafted interactions, and deep content. | **One signature interaction**, done well, beats animating everything. For you: the architecture diagrams. |
| **rauno.me** | Typographic precision, whitespace, tiny details (focus states, hover timing). | **Craft in details** over decoration: real focus styles, consistent spacing scale. |
| **cassie.codes** | Distinct visual identity (illustration, SVG animation) that is memorable at a glance. | Own a **visual motif** tied to your work instead of template tokens. |

Common SEO pattern across all of them: the person's **name is the brand** (title, H1, domain or handle), each project or post is its own URL, and the social profiles link back consistently.

---

## 7. Prioritized Roadmap

Legend for complexity: **S** < 1 h · **M** half-day · **L** 1–2 days

### P0 — Critical
| ID | Problem | Solution | Benefit | Cx | Files |
|---|---|---|---|---|---|
| P0-1 | Contact form drops every message | Remove it (mailto + copy + LinkedIn), or wire it to Formspree/Web3Forms with a real `<form>`, `name`s, `required`, honeypot and a success state | Stops losing leads | S | `contact.astro`, `i18n/index.ts` |
| P0-2 | Full name absent; title "JeanDev"; identical EN/ES meta | Per-locale `title`/`description` props; H1 = full name | Core requirement for branded search | S | `Layout.astro`, `pages/index.astro`, `pages/es/index.astro`, `hero.astro`, `data.ts` |
| P0-3 | No canonical/hreflang; `/es` and `/es/` duplicates | `site` + `trailingSlash` in config, `vercel.json` redirect, canonical + hreflang tags | Clean indexing of both locales | S | `astro.config.mjs`, `vercel.json` (new), `Layout.astro` |
| P0-4 | No sitemap / robots.txt | `@astrojs/sitemap` with i18n + `public/robots.txt` | Discovery, Search Console submission | S | `astro.config.mjs`, `package.json`, `public/robots.txt` |
| P0-5 | No structured data | ProfilePage + Person + WebSite JSON-LD | Entity association name ↔ profession ↔ GitHub/LinkedIn | S | `Layout.astro` (or `components/SEO/`) |
| P0-6 | CV PDF Author is another person; no Title | Fix in Word (File → Info → Properties → Author, Title), re-export, rename with full name | Correct identity in Google/ATS/viewers | S (you, in Word) | `public/*.pdf`, `navbar.astro` |
| P0-7 | Mobile-menu links focusable while hidden; no aria-expanded / Esc | `inert`/`hidden` when closed, `aria-expanded`, `aria-controls`, Esc + focus return | Keyboard and screen-reader access | S | `navbar.astro` |
| P0-8 | Content invisible without JS; no reduced-motion | JS-gated `.reveal`, `prefers-reduced-motion` block | Robustness, a11y | S | `Layout.astro`, `global.css` |

### P1 — High impact
| ID | Problem | Solution | Benefit | Cx | Files |
|---|---|---|---|---|---|
| P1-1 | No Experience section | New `Experience.astro` timeline driven by `data.ts` (company, role, dates, 2–3 bullets, stack) | The section recruiters look for first | M | `components/Experience/` (new), `data.ts`, `i18n`, pages |
| P1-2 | Hero/About copy generic; contradictory stats | Rewrite (section 5); remove stat cards or replace with verified facts | Credibility, clarity | S | `data.ts`, `i18n/index.ts`, `about.astro` |
| P1-3 | Internify not featured; wrong repo link; portfolio card first | Featured large Internify card; reorder; link `InternifyU-Laravel`; move "Portfolio" to the end or remove it | Showcases your best work | S | `data.ts`, `projects.astro`, `ProjectCard.astro` |
| P1-4 | Fake CSS mockups | Real screenshots (via `astro:assets`, AVIF/WebP) or architecture diagrams for confidential work | Proof instead of decoration | M | `ProjectCard.astro`, `src/assets/projects/` |
| P1-5 | No OG/Twitter cards; no OG image | OG/Twitter meta + a 1200×630 `og.png` (name, role, URL) | Rich previews when recruiters share your link on LinkedIn/WhatsApp/Slack | S | `Layout.astro`, `public/og.png` |
| P1-6 | No photo | Professional headshot in hero/about; used in schema + OG | Trust, recognition | S | `hero.astro`/`about.astro`, `src/assets/` |
| P1-7 | Skills wall of 33 chips | Group into Backend · Databases · Frontend · Automation & AI · Mobile · Tooling. Cut package managers. Add React Native, REST APIs, web scraping. Fix duplicate HTML5 and the GitLab-logo "Git" chip | Communicates strengths at a glance | S | `data.ts`, `tech.astro` |
| P1-8 | CV and social links not prominent; footer wasted | CV + GitHub + LinkedIn in hero; CV visible in mobile header; footer with full name, email, links | Conversion | S | `hero.astro`, `navbar.astro`, `footer.astro` |
| P1-9 | Entity inconsistency off-site | GitHub name/bio/location/README/pins; LinkedIn headline + website + Featured; Internify footer credit link | Google ties the profiles together | S (you) | — |
| P1-10 | Search Console not set up | Verification meta tag + sitemap submit + request indexing | Visibility into indexing and branded queries | S | `Layout.astro` |
| P1-11 | Spanish typos, tag casing | Proofread `data.ts` / `i18n` | Professionalism in both languages | S | `data.ts`, `i18n/index.ts` |

### P2 — Medium impact
| ID | Problem | Solution | Benefit | Cx | Files |
|---|---|---|---|---|---|
| P2-1 | 34 third-party icon requests | Self-host and inline the SVGs | Faster first paint, no external dependency | S–M | `src/icons/` (new), `data.ts`, `tech.astro`, `ProjectCard.astro` |
| P2-2 | Render-blocking Google Fonts | Self-host via Fontsource + preload, drop weight 300 | Faster FCP, privacy (no Google request) | S | `Layout.astro`, `global.css`, `package.json` |
| P2-3 | Single page = 2 indexable URLs | Case-study pages `/projects/[slug]/` (EN+ES) using a content collection | More indexable pages and depth for name/topic queries | L | `src/content/projects/`, `src/pages/projects/[slug].astro`, `src/pages/es/proyectos/[slug].astro` |
| P2-4 | Generic visual identity | "Systems blueprint" direction: new tokens, drop glass/glow/blobs, architecture-diagram motif, light mode | Memorability, distinction | L | `global.css`, all components |
| P2-5 | Inline `onmouseover` styling, no focus styles | Move to CSS `:hover, :focus-visible` | A11y, CSP-ready, cleaner | S | `tech.astro`, `ProjectCard.astro` |
| P2-6 | Glass blur everywhere | Remove `backdrop-filter` from cards | Smoother scroll on low-end mobile | S | `global.css` |
| P2-7 | Default plain-text 404 | `src/pages/404.astro` | Polished, keeps visitors | S | new |
| P2-8 | Language toggle goes to root only, unlabeled | Keep the current section hash, add `hreflang`/`lang`/`aria-label` | UX, a11y | S | `navbar.astro` |
| P2-9 | SVG-only favicon | PNG 32×32 + `apple-touch-icon` 180×180 | Correct icons on iOS / Google results | S | `public/`, `Layout.astro` |
| P2-10 | Emoji icons | Inline SVG icons (Lucide, copied as SVG, no dependency) | Consistent rendering | S | `contact.astro`, `data.ts` |

### P3 — Nice to have
| ID | Idea | Benefit | Cx |
|---|---|---|---|
| P3-1 | `/notes` writing section (2–4 technical posts) | Long-term SEO engine; proves depth | L |
| P3-2 | Upgrade to Astro 5 (native SVG components, fonts API, content layer) | Maintainability | M |
| P3-3 | Name domain (`leroyperryman.dev`) with 301s | Brand ownership, independence from is-a.dev | S + $ |
| P3-4 | View Transitions between home and case studies | Polish | S |
| P3-5 | Vercel Web Analytics or a privacy-friendly counter | Know which CTAs convert | S |
| P3-6 | Bing Webmaster Tools | ChatGPT/Copilot search visibility | S |
| P3-7 | Single lockfile, devDependencies cleanup, README rewrite | Hygiene; the README is public on your pinned repo | S |

---

## 8. Implementation Plan (incremental, preserving the architecture)

The architecture stays: Astro static, Tailwind, `data.ts` + `i18n` as the content source, same component folders. Dependencies added, at most: `@astrojs/sitemap` (official, build-time only) and optionally Fontsource packages. No client framework.

| Phase | Contents | Output |
|---|---|---|
| **1 — SEO & correctness foundation** | P0-1…P0-8 (except P0-6, which you do in Word), P1-5 meta (OG image can be a placeholder), P1-10 verification tag slot, P2-7 404 | Indexable, structured, accessible, nothing broken. Validate: `astro check`, build, Rich Results Test, view-source |
| **2 — Content & positioning** | P1-1 Experience, P1-2 copy, P1-3 project order/featured, P1-7 skills, P1-8 CTAs/footer, P1-11 proofreading | The site tells the right story in EN and ES |
| **3 — Performance cleanup** | P2-1 icons, P2-2 fonts, P2-5, P2-6, P2-9, P2-10 | Zero third-party requests, faster first paint |
| **4 — Visual identity + depth** | P2-4 redesign, P1-4 screenshots/diagrams, P1-6 photo, P2-3 case-study pages | Distinctive, evidence-based portfolio |
| **5 — Growth** | P3 items as wanted | |

### What I need from you before Phases 1–2
1. **Contact form:** remove it (recommended), or Formspree/Web3Forms (you create the free account and give me the endpoint)?
2. **Experience facts:** role title and start/end month for TiCloud, Ecotec and MEFCCA, plus any real numbers (users, branches, messages per day, hours saved).
3. **University** name (for `alumniOf`) and your city/country as you want it shown.
4. **English level** you're comfortable stating.
5. **Assets:** a headshot, and whether Ecotec/TiCloud screenshots may be shown publicly (otherwise I'll use architecture diagrams).
6. **Name usage:** confirm "Leroy Jeanpierre Perryman Alemán" as the canonical form and "Leroy Perryman" as the short form.
