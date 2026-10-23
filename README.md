# Flytics Website: Design, Architecture & Implementation Guide

Marketing website for **Flytics** ("Make Business Decisions Easier" / "Ease of Business Decision"), powered by **Figurative Analytics Pvt. Ltd.** (India) and **Figurative Analytics LLC** (USA), and an official **Oracle** and **Databricks** partner, built with **Claude**.

Live Reference: [flyticsglob.com](http://flyticsglob.com/index.html)

---

## 1. Brand Identity & Entities

- **Brand Name**: Flytics
- **Taglines**: "Make Business Decisions Easier" & "Ease of Business Decision"
- **Mission**: Accelerating business growth through visual data insights, increasing efficiency, and gaining a competitive advantage by leveraging cloud-based technologies.
- **Legal Entities**:
  - **India**: Figurative Analytics Pvt. Ltd. — C-1305, Ganesh Glory 11, Opp. BSNL, Jagatpur Road, Jagatpur, Ahmedabad - 382470, Gujarat, India.
  - **USA**: Figurative Analytics LLC — 16192 Coastal Hwy, Lewes, Sussex County, Delaware 19958, USA.
- **Official Inquiries**: `information@flyticsglob.com`
- **Official Channels**:
  - LinkedIn: `https://www.linkedin.com/company/flytics/`
  - Instagram: `https://www.instagram.com/flytics_03/`
- **Partner strip**: Databricks, Oracle, Claude (infinite marquee, see section 9).

---

## 2. Brand Colour Palette

Sampled from the official logo (`logo_03.png`):

| Token | Hex | Role |
| --- | --- | --- |
| `brand-navy` | `#2F6199` | Primary brand, headings, active nav items |
| `brand-navy-900` | `#0B1F3A` | Dark hero background, footer, deep contrast |
| `brand-navy-700` | `#1B3F6B` | Navy shade, hover states, gradients |
| `brand-sky` | `#72A6D9` | Secondary accent, icons, soft highlights, links on dark |
| `brand-sky-100` | `#E8F1FA` | Pill backgrounds, subtle badge backgrounds |
| `brand-orange` | `#F99F33` | Action color, primary CTA buttons, stat highlights |
| `brand-orange-600` | `#E5871A` | CTA hover state |
| `ink` | `#0F172A` | Primary text on light surfaces |
| `muted` | `#5B6B80` | Subhead & body text |
| `surface` | `#F7FAFD` | Alternating section background |
| `white` | `#FFFFFF` | Card surfaces |

**Signature Hero Gradient**: `linear-gradient(135deg, #0B1F3A 0%, #1B3F6B 50%, #2F6199 100%)`

---

## 3. Tech Stack

- **Framework**: Next.js 16 (App Router with Turbopack, partial pre-rendering enabled)
- **Language**: TypeScript (`strict: true`, zero `any`)
- **Styling**: Tailwind CSS v4 (`@import "tailwindcss"` with `@theme inline` tokens)
- **Animation**: `motion/react` (Framer Motion)
- **Smooth Scroll**: `lenis` (synced with RAF, respects `prefers-reduced-motion`)
- **Icons**: `lucide-react` + inline SVGs for brand logos (LinkedIn, Instagram)
- **Forms**: React Hook Form + Zod schema validation
- **Fonts**: `next/font/google` with Inter (body) & Sora (headings)

---

## 4. Site Architecture & Route Map

```
/                                   Home (Hero, Partners, Stats, Services, 4-step Process, Case Study, Migration Diagram, Verticals, Insights, CTA)
├── /solutions                      Services & Solutions Overview
│   ├── /solutions/data-analytics               Data Analytics & Interactive BI Dashboards
│   ├── /solutions/data-engineering             Data Engineering & Simplified Architecture
│   ├── /solutions/data-integration             Data Integration & Cross-Platform Automation
│   ├── /solutions/aiml                         AI & Machine Learning Decision Models
│   ├── /solutions/supply-chain-intelligence    Supply Chain Intelligence
│   ├── /solutions/legacy-to-cloud-migration    Legacy to Cloud Migration
│   ├── /solutions/utility-analytics            Utility & Smart Meter Analytics
│   └── /solutions/data-platform-modernisation  Lakehouse Modernization
├── /platforms                      Technology Ecosystem Overview
│   ├── /platforms/oracle                       Oracle OCI, ADW, GoldenGate, ODI, OAC
│   └── /platforms/databricks                   Databricks Lakehouse, Unity Catalog, Delta Live Tables
├── /work                           Case Studies Index (Filterable)
│   ├── /work/global-cpg-supply-chain           Tier-1 CPG Lakehouse Deployment
│   ├── /work/national-utility-grid-analytics   Smart Meter IoT Telemetry
│   ├── /work/pharma-cloud-data-migration       Legacy Oracle to Databricks Cutover
│   └── /work/smart-factory-iot-modernisation   Connected Factory OEE & Predictive Maintenance
├── /industries                     Vertical Solutions Overview
│   ├── /industries/manufacturing               Connected Factory & Predictive Maintenance
│   ├── /industries/pharma                      Clinical Trial & 21 CFR Part 11 Compliance
│   ├── /industries/utilities                   Smart Grid & Meter Telemetry
│   └── /industries/retail-cpg                  Omnichannel Demand & Dynamic Pricing
├── /about                          About Flytics (Mission, Values, Timeline, Leadership)
├── /careers                        Careers (Open engineering & consulting positions)
├── /insights                       Engineering Insights & Technical Blueprints
│   ├── /insights/oracle-to-databricks-migration-blueprint
│   ├── /insights/real-time-supply-chain-analytics-lakehouse
│   └── /insights/utility-grid-smart-meter-modernisation
├── /contact                        Assessment Request Form (Validated with Zod + honeypot)
├── /privacy                        Privacy Policy
├── /terms                          Terms of Service
├── /sitemap.xml                    Dynamic XML Sitemap
├── /robots.txt                     Robots Configuration
└── /api/contact                    POST Endpoint for Assessment Requests
```

---

## 5. Components & Directory Structure

```
src/
├── app/                            App Router routes & layouts
│   ├── layout.tsx                  Root layout (fonts, metadata, navbar, footer, Lenis)
│   ├── globals.css                 Tailwind v4 tokens & reset styles
│   ├── page.tsx                    Home page
│   ├── solutions/ [slug]/          Service & solution pages
│   ├── platforms/ oracle/ databricks/ Platform partner pages
│   ├── work/ [slug]/               Problem, Approach, Result case studies
│   ├── industries/ [slug]/         Industry vertical pages
│   ├── about/ careers/ contact/    Company, hiring, and contact pages
│   ├── api/contact/route.ts        Validated contact form API handler
│   ├── sitemap.ts & robots.ts      SEO generators
│   └── not-found.tsx               Branded 404 page
├── components/
│   ├── layout/
│   │   ├── FloatingNavbar.tsx      Fixed glass pill navbar with scroll shrink & hide/show
│   │   ├── MegaMenu.tsx            Interactive dropdown menus for desktop
│   │   ├── MobileSheet.tsx         Full-screen mobile drawer with focus trap & Esc support
│   │   ├── Footer.tsx              Navy footer, white strip hover on links
│   │   └── LenisProvider.tsx       Smooth scroll manager
│   ├── sections/
│   │   ├── Hero.tsx                Animated circuit background & staggered headlines
│   │   ├── PartnerStrip.tsx        Infinite Databricks / Oracle / Claude logo strip
│   │   ├── Stats.tsx               Outcome counters with CountUp animation
│   │   ├── SolutionGrid.tsx        Interactive service cards
│   │   ├── ProcessTimeline.tsx     4-step process from flyticsglob.com (Frame, Collect, Process, Visualize)
│   │   ├── CaseStudyCard.tsx       Featured case study split-card
│   │   ├── MigrationDiagram.tsx    Animated Oracle -> Databricks migration diagram
│   │   ├── IndustryChips.tsx       Vertical chips with quick links
│   │   ├── InsightsTeaser.tsx      Article highlights
│   │   └── CTABand.tsx             High-impact bottom assessment banner
│   ├── ui/
│   │   ├── Logo.tsx                Logo_03.png renderer + white LogoPlate for dark areas
│   │   ├── PartnerLogos.tsx        Text wordmark fallbacks for partners
│   │   ├── CurrentYear.tsx         Client-side copyright year
│   │   ├── Button.tsx              Pill-shaped motion button (primary, secondary, ghost)
│   │   ├── Card.tsx                White card with hover lift & sky border
│   │   ├── Badge.tsx               Chip badges for tags & verticals
│   │   ├── SectionHeader.tsx       Eyebrow + H2 + description
│   │   ├── LinkedinIcon.tsx        SVG icon for LinkedIn
│   │   └── InstagramIcon.tsx       SVG icon for Instagram
│   └── motion/
│       ├── FadeUp.tsx              Viewport-triggered fade & rise
│       ├── Stagger.tsx             Container for staggered children
│       ├── CountUp.tsx             Numeric animated counter
│       └── Marquee.tsx             Infinite scrolling strip
├── content/
│   ├── partners.tsx                Partner strip data, auto-detects logo files
│   ├── solutions.ts                Typed services data (Data Analytics, Engineering, Integration, AI/ML, etc.)
│   ├── case-studies.ts             Detailed project case studies
│   ├── industries.ts               Sector pain points & use cases
│   ├── insights.ts                 Engineering articles
│   ├── team.ts                     Leadership bios
│   └── jobs.ts                     Active open positions
├── lib/
│   ├── motion.ts                   ALL animation timings (single source)
│   ├── utils.ts                    cn() utility (clsx + tailwind-merge)
│   ├── seo.ts                      Metadata generator
│   └── schema.ts                   JSON-LD structured data builder
└── types/
    └── content.ts                  TypeScript interfaces for all models
```

---

## 6. How Flytics Processes & Works (The 4 Steps)

Directly implemented from `flyticsglob.com`:
1. **Frame the Problem**: Collaborate with business users to identify pain areas in business decisions.
2. **Collect the Data**: Review the existing systems and collect data from heterogeneous sources to draw meaningful insights.
3. **Process the Data**: Apply best-fit algorithms and transformation pipelines on collected data to draw conclusions.
4. **Visualize the Result**: By using appropriate data visualization techniques, results are analyzed for quick business decisions.

---

## 7. Development & Verification

### Running Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build
```bash
npm run build
```
Generates 42 static & dynamic pages cleanly with Turbopack. Zero TypeScript or build errors.

---

## 8. Animation Rules (slow, calm, consistent)

- Library: `motion/react`. **Every timing lives in `src/lib/motion.ts`**; never hard-code a duration or delay in a component.
- Values: UI hover/press 0.35s, section reveal 0.9s, hero 1.1s, route change 0.5s, counters 2.4s, list stagger 0.14s, hero stagger 0.2s, entrance distance 16px, ease `[0.22, 1, 0.36, 1]`.
- Nothing faster than 0.3s; nothing moves more than 24px on entrance. Animate only `transform` and `opacity`.
- `prefers-reduced-motion` is handled globally in `globals.css` (no marquee, no smooth scroll, near-instant transitions).

---

## 9. Project Rules (must follow)

### 9.1 Logo
1. The only logo is **`public/brand/logo_03.png`** (client file, 2802x998). Never redraw, recolour, crop, trace into SVG, or replace it with an icon or text.
2. Render it only through `src/components/ui/Logo.tsx` (`<Logo />`), which keeps the aspect ratio.
3. The wordmark is navy, so on dark backgrounds (navbar over the hero, footer) use the white plate `<LogoPlate />`; on light backgrounds use `<Logo />`.
4. Sizes: navbar 34px high (30px after scroll), footer 40px.
5. Use the same file for the favicon source, the Open Graph image and the JSON-LD `logo`.

### 9.2 Partner strip (Databricks, Oracle, Claude)
1. Home page, directly under the hero. Exactly three partners: **Databricks, Oracle, Claude**. No other partner names anywhere on the site.
2. **Infinite marquee:** the logos circle continuously, linear easing, about 28s per loop, with no pause or jump at the loop point (CSS keyframes `marquee` in `globals.css`).
3. Pauses on hover; static under reduced motion. Edges fade via a CSS mask (transparent to black at 12%, back at 88%).
4. Each logo sits in a white card: 64px high, min-width 220px, 1px `#E3ECF5` border, 4rem gap. Logo image max height 36px, `object-contain`, never stretched.
5. The set of three is repeated 3 times so a loop is always wider than the screen.
6. **Supplying the real logos:** copy the files into `public/partners/` named exactly `databricks`, `oracle`, `claude` with extension `.svg` (preferred), `.png`, `.webp` or `.jpg`. They are picked up automatically by `src/content/partners.tsx`; until a file exists a text wordmark is shown. Use the official artwork unmodified.

### 9.3 Footer
1. Background: gradient `#0B1F3A` to `#06142A`, with a 4px top line (`#2F6199`, `#72A6D9`, `#F99F33`).
2. Colours: headings sky `#72A6D9`, links `white/70`, icons orange `#F99F33`, copyright `white/55`. Orange only for the CTA button and small icons.
3. Layout (12 columns): brand + CTA (4) | Services (2) | Company (2) | Offices + email (4). One column on mobile, two on tablet.
4. **Link hover:** every footer link (columns, email, legal) uses the class `link-underline`. On hover or keyboard focus the text turns white and a **white 2px strip draws left to right under the text** in 0.45s; it retracts on mouse-out. It is defined once in `globals.css`; reuse it for any link on a dark background.
5. Social buttons: 40px round, `white/10`, hover `#2F6199`.
6. The year comes from `<CurrentYear />`. Do not call `new Date()` in a server component (the build fails with Cache Components).

### 9.4 Layout cleanliness (anti-mess)
1. One container: `max-w-[1200px]`, `px-4 md:px-8`. Only backgrounds go full width.
2. Section padding `py-16` mobile, `py-24` desktop. Alternate white and `#F7FAFD`; at most one dark band between the hero and the final CTA.
3. Every section: eyebrow, one H2, one description line, then content.
4. Cards in a grid share the same height, padding (`p-6`), 20px radius and shadow. Max 4 per row.
5. Body copy max 3 lines per card; paragraphs max 68 characters wide.
6. Only palette colours from section 2. No horizontal scroll from 320px.

### 9.5 Code rules
1. TypeScript strict, no `any`. Motion timings only from `src/lib/motion.ts`.
2. This is a newer Next.js than most docs describe (Cache Components on). Read the matching guide in `node_modules/next/dist/docs/` before using a Next.js API.
3. Before finishing any change run `npx tsc --noEmit` and `npx next build`; both must pass.

---

## 10. Unique Design Direction ("Decision Flow")

The site must not look like a generic SaaS template. The identity is **data turning into a decision**, taken from the logo (cloud, circuit chip, rising bars).

### 10.1 Signature elements (use consistently)
1. **Decision-flow visual:** a glass console card with a three-node pipeline (Sources, Lakehouse, Decision), a dashed orange line that flows between nodes, bars that grow in sequence and a white trend line that draws itself. The last bar is always orange (the "decision").
2. **Aurora backdrop on dark sections:** 2 to 3 large blurred blobs (navy, sky, a little orange) drifting very slowly (20s) over a masked fine grid. No flat gradients, no stock photos.
3. **Hand-drawn underline** under the one key word of each hero/section headline, drawn left to right (1.4s). One per page.
4. **Floating chips** (glass or orange) that bob slowly (7s to 11s) next to visuals.
5. **Asymmetric layouts:** text left (7 columns), visual right (5 columns). Avoid centred text over a centred stack on desktop.
6. **Gradient text** (`.text-gradient-brand`) for one word per headline only.

### 10.2 Hero specification
- Left (lg: 7 cols): status chip, H1 (`clamp(2.4rem, 5.2vw, 4.4rem)`, white, Sora 800), 2-line paragraph (`white/70`, max 36rem), two CTAs (orange primary with shine sweep, ghost secondary), 3-item proof row.
- Right (lg: 5 cols): decision-flow console with two floating chips. On mobile it stacks below the text at full width, chips hidden except the orange "Decision ready" chip.
- Top padding clears the floating navbar (`pt-32` mobile, `pt-40` desktop). No fixed `min-h`; height follows content so nothing is cramped or stretched.
- Entrance order: chip, H1, paragraph, CTAs, proof row (0.2s stagger, 1.1s each), then the console (delay 0.7s), bars (delay 1.2s), trend line (delay 1.6s).
- Heading and text colours are always set by explicit classes. Global heading styles live in `@layer base`, so any utility class (`text-white`, `text-xl`) overrides them. Never put heading styles outside a layer again.

### 10.3 Motion and transitions
- Every link and button eases colour, background, border, shadow, transform and opacity over 0.35s (global rule in `globals.css`).
- Primary buttons have a soft light **sheen** that sweeps across every 5s.
- Navbar scroll-progress line is a spring-smoothed `scaleX` (no React state, GPU only), gradient sky to orange, 3px.
- Navbar hide/show uses 0.5s with the standard ease.
- Cards lift 4px and gain a sky border on hover (0.4s). Icons nudge 2px.
- Lists reveal with a 0.14s stagger; sections reveal at 0.9s.
- Ambient loops (aurora 20s, float 7s and 11s, flow 2.6s, marquee 28s) are CSS keyframes, so they stop automatically with `prefers-reduced-motion`.
- Do not add any animation that is not slow, eased and purposeful.

### 10.4 Footer text and colour fixes
- Footer column headings must be readable: sky `#72A6D9`, 12px, uppercase, `tracking-[0.18em]`. Never inherit the dark global heading colour.
- Links `white/70` at 14px with the white sliding strip on hover (section 9.3).

### 10.5 Cross-check list (before every delivery)
- [ ] Hero text is white on navy and fully readable at 320px, 768px, 1280px and 1920px.
- [ ] Footer headings, links and addresses readable; hover strip animates in and out.
- [ ] Navbar progress line glides while scrolling (no stepping).
- [ ] Logo is `logo_03.png`, on a white plate over dark areas.
- [ ] Partner strip shows Databricks, Oracle and Claude and never stops.
- [ ] `npx tsc --noEmit` and `npx next build` both pass.

---

## 11. No-Box Layout Rule and Neutral Positioning

### 11.1 No-box rule
The home page must not be a stack of bordered cards. Each section has its own layout language:

| Section | Layout |
| --- | --- |
| Hero | Asymmetric text + floating decision-flow console |
| Partner strip | Infinite logo marquee |
| Stats | Dark full-bleed band, big numbers split by hairlines |
| Solutions | Numbered rows with hairlines; navy fill sweeps across a row on hover |
| Process | Vertical timeline, line draws while scrolling, pill tags |
| Case study | Dark full-bleed, one huge gradient metric, text directly on the background |
| Modernisation path | Three open columns joined by a dashed line that draws itself |
| Industries | Large typographic list, orange underline grows on hover |
| Insights | Reading list rows, text slides on hover |
| Final CTA | Dark aurora band, big headline left, buttons right |

Rules:
1. No `border + rounded + shadow` card for ordinary content. Use hairlines (`border-[#0B1F3A]/15`), whitespace, numbers and type size for structure.
2. Boxes are only allowed for the hero console, form fields, the navbar pill and partner logo tiles.
3. Alternate backgrounds: dark band, white, light grey; never two identical neighbours.
4. `SectionHeader` is editorial: eyebrow with a rule, big title left (7 cols), short text right (5 cols). Use `invert` on dark sections.
5. Any new section must pick a layout not already used on the page.

### 11.2 Neutral positioning
- Flytics is a general data, cloud and AI consultancy. Oracle and Databricks are **partners**, not the whole story.
- Hero, headlines and CTAs speak about analytics, engineering, integration, AI/ML and decisions. Platform names appear only in the partner strip, platform pages, case studies and as examples ("Databricks, Oracle Cloud, AWS, Azure").
- Never write copy that implies Oracle to Databricks is the only service.

### 11.3 Colour bug to avoid
- Do not use `text-[clamp(...)]`; Tailwind reads it as a colour and the text turns black. Use `text-[length:clamp(...)]`.

---

## 12. Inner Pages (same no-box style)

Applies to: Solutions, Solution detail, Work, Case study detail, Platforms (Oracle, Databricks), Industries, Industry detail, Insights, Article, About, Careers, Contact, Privacy, Terms.

### 12.1 Shared page structure
1. Every inner page starts with `<PageHero>` (`src/components/ui/PageHero.tsx`): dark aurora band, breadcrumb, eyebrow with rule, left-aligned H1 (`text-[length:clamp(2.1rem,4.6vw,3.8rem)]`), description, optional buttons and optional right-hand aside. It clears the floating navbar with `pt-36` / `lg:pt-44`; **do not wrap pages in `pt-24`**.
2. Body sections use `<SectionHeader>` (add `invert` on dark bands), then content in the layouts below.
3. Every page ends with `<CTABand />` except legal pages.
4. Detail pages: breadcrumb `Home > Section > Item`, `generateMetadata` and `generateStaticParams` stay; unknown slugs call `notFound()`.

### 12.2 Layout per page type
| Page | Layout |
| --- | --- |
| Solutions list | Numbered rows (hairlines), navy sweep on hover |
| Solution detail | Outcomes as big numbers on a dark band, features as numbered two-column list, partner logos (from `public/partners`), related case study as open text |
| Work list | Large rows: industry tag, title, one headline metric, arrow |
| Case study detail | Problem / Approach / Result as three labelled open columns, metric bar, tech tags as pills, next-project link |
| Platforms | Partner logo large, capability list as hairline rows, certifications as text list; neutral intro on `/platforms` |
| Industries / detail | Typographic list; detail: pain points and use cases as numbered rows |
| Insights / article | Reading list; article column `max-w-2xl`, 1.0625rem / 1.8 line height, LinkedIn "originally published" note |
| About | Story as drawn timeline, leadership and team as open rows (initials in a circle or photo), values as numbered rows, partner logos |
| Careers | Perks as three numbered open columns, roles as hairline rows with Apply button |
| Contact | Form on the open white background (underlined or lightly filled fields, no card), "What happens next" as numbered steps on a dark band, contacts and offices as plain text with small icons |
| Privacy / Terms | Single reading column (`max-w-[760px]`, 1.0625rem / 1.8), numbered headings separated by a hairline |

### 12.3 Allowed boxes on inner pages
Only form fields, buttons, pill tags, the navbar and partner logo tiles. Everything else is open layout.

### 12.4 Quality checklist per page
- [ ] `PageHero` text white and readable, breadcrumb links animate (`link-underline`).
- [ ] No leftover `Card` or `rounded-2xl border shadow` blocks.
- [ ] Sections alternate dark / white / light grey with different layouts.
- [ ] All animations come from `src/lib/motion.ts` (slow and eased).
- [ ] Neutral copy: Oracle and Databricks named as partners, not as the only offering (platform pages excepted).
- [ ] `npx tsc --noEmit` and `npx next build` pass.

### 12.5 Hover-sweep rule (bug fixed)
Any row with a background that sweeps in on hover (`absolute inset-0 -z-10 ... scale-x-0 group-hover:scale-x-100`) **must have `isolate` on the same `group relative` element**. Without it the `-z-10` layer drops behind the section background and the row text (white on hover) disappears.

---

## 13. Accordion (FAQ-style) Content Rule

Too much text must never be visible at once. Long or repeated content is shown as a **headline row that expands on click**.

### 13.1 Component
`src/components/ui/Accordion.tsx` (client component, content is any ReactNode, so pages stay server components).
- Row = hairline, optional number (`01`), big title, optional one-line summary, optional right-hand tag, round plus button.
- Click: the plus rotates 45 degrees into a cross and fills orange; the panel unfolds with a **0.7s height** ease plus a 0.5s fade; the title turns brand blue (orange on dark).
- One row open at a time by default (`multiple` for more). `defaultOpenId` opens the first row on load so the page never looks empty.
- Accessible: real `<button>` with `aria-expanded` / `aria-controls`, panel `role="region"`, keyboard operable.
- Use `invert` on dark bands.

### 13.2 Where it is used
Home solutions list, solutions list and detail, industries list and detail, case study detail (Problem / Approach / Results), platform capabilities, About values, Careers roles, Privacy and Terms sections.

### 13.3 When to use it
- More than 3 bullet points, or more than one paragraph under a heading: use an accordion.
- Short intros, hero text, headline numbers and calls to action stay visible.
- Never nest accordions. Never hide the only CTA of a page inside one.

---

## 14. Navbar, Logo and Partner Strip Fixes

- **Navbar progress line** is no longer inside the pill (it looked like a stray underline under the logo). It is a 3px line fixed to the very top of the screen, spring-smoothed, sky to orange.
- **Logo** in the navbar: 40px high (34px after scroll), white plate only over the dark hero, never boxed on light backgrounds. Navbar height 76px (60px scrolled).
- **Partner strip:** uniform tiles (240 x 80), equal 4rem gap everywhere including the loop seam (the marquee container itself has `gap: var(--gap)`), logo box 180 x 40, `object-contain`. Databricks is scaled 1.3x because its artwork has built-in padding.

---

## 15. Navbar v2 and Partner Strip (no boxes)

### 15.1 Navbar
- Pill layout is a 3-column grid: **logo left | links centred | CTA right**. Height 76px, 60px after scroll.
- **Hover highlight:** one soft pill (`navHover`, `layoutId`) glides between links with a spring (stiffness 260, damping 30). No underlines.
- **Active page:** link colour changes and a 4px orange dot sits under it.
- **One shared dropdown** (`MegaMenu`) for Solutions, Platforms and Industries: it opens under the pill at the pill's own width (never overflows the screen), cross-fades between categories, and closes when the pointer leaves the header. Content is open text: eyebrow + "Explore all" link on the left, two columns of title + description rows with hairlines on the right. No icon boxes.
- Dropdown, chevron and highlight timings: 0.3s to 0.5s, eased. Keyboard focus on a link also opens its dropdown.
- Scroll progress is the 3px line at the very top of the screen (never inside the pill).

### 15.2 Partner strip
- **No tiles, borders or shadows.** Logos float on the section background.
- Each logo sits in a 220 x 64 slot, 3rem gap (also at the loop seam), shown at 70% opacity and grayscale; on hover the logo returns to full colour and opacity over 0.5s.
- Still an infinite marquee (28s loop, pauses on hover, edge fade mask).

### 15.3 Mobile menu (matches the desktop style)
- Full-screen dark sheet (`#071A33`) with a soft blue glow; header has the real logo on a white plate and a round close button.
- Links are big numbered rows (01 to 07, 24px Sora) separated by hairlines; they rise in one by one (0.7s each, 0.07s apart).
- Items with sub-pages show a **plus button**; tapping it opens the sub-list with a 0.6s height animation and the plus turns into an orange cross (same behaviour as the accordion). Sub-pages are closed by default so the menu is short.
- Body scroll is locked while open, `Esc` closes, `role="dialog"` with `aria-modal`. Orange CTA pinned at the bottom.

---

## 16. Link Underline, Company Menu and Hover Backgrounds

### 16.1 Underline that never goes back (`.link-underline`, `globals.css`)
- The strip is a `::after` element scaled with `transform: scaleX`.
- **Hover in:** `transform-origin: left`, strip grows left to right (0.55s).
- **Hover out:** `transform-origin: right`, strip shrinks toward the right, so it keeps travelling forward and leaves on the right side instead of retracting to the left. Origin changes instantly; only the scale is transitioned.
- The class only draws the strip (in `currentColor`). Colour change on hover is set by the element: footer and hero links use `hover:text-white`, light-background links keep their own colour. Never force white inside the class.

### 16.2 Navbar structure (less clutter)
Top level: **Solutions, Work, Platforms, Industries, Company** + the Request Assessment button.
**Company** dropdown groups: Who We Are (`/about#who-we-are`), Our Story (`/about#story`), Leadership (`/about#leadership`), **Careers** (`/careers`), Insights (`/insights`), Contact (`/contact`). The left-hand link of that panel reads "About Flytics" and goes to `/about`.
The About page has matching section ids (`who-we-are`, `story`, `leadership`, `partners`) with `scroll-mt-28` so the floating navbar never covers the heading. The same grouping is used in the mobile menu. Careers also stays in the footer.

### 16.3 Hover background animation
- Top-level links: one gradient pill (`#E3EFFB` to `#F1F6FC`; `white/15` on the dark hero) glides between hovered links with a spring.
- Dropdown rows: a soft blue gradient **sweeps in from the left** on hover and leaves toward the right (same rule as the underline: `origin-right scale-x-0` resting, `group-hover:origin-left group-hover:scale-x-100`), 0.6s eased; the icon scales to 1.1.
- Every sweep layer needs `isolate` on its row (see 12.5).

---

## 17. Two Forms, Insights Outside, Slower Underline

### 17.1 Two separate forms
| Form | Page | Purpose | API |
| --- | --- | --- | --- |
| **Business** | `/contact` | Request a data assessment (name, work email, company, industry, platform, message, consent) | `POST /api/contact` |
| **Career** | `/careers/apply` | Apply for a role (name, email, phone, experience, role, LinkedIn/portfolio link, resume link, about you, consent) | `POST /api/careers` |

Rules for both:
- Same visual style: fields with only a bottom line, uppercase small labels, orange full-width submit button, numbered steps beside the form on desktop.
- Both have a honeypot field and server-side Zod validation; success replaces the form with a confirmation and a "submit another" button.
- Each page links to the other ("Looking for a job? Apply here" on Contact; "Looking to work with us as a client?" on Apply).
- Careers page: the hero has **Apply now**; each role's Apply button opens `/careers/apply?role=<slug>` and the role is pre-selected. An "Open application" option exists for unlisted roles.
- Resume is a **link** (Drive, OneDrive, Dropbox) so no file storage is needed; if file upload is added later, store files outside the repo (S3 or similar) and virus-scan them.
- Production: replace the `console.log` in both API routes with email or ATS delivery (Resend, SMTP) before launch. `/careers/apply` is in the sitemap.

### 17.2 Navbar
Top level: **Solutions, Work, Platforms, Industries, Company, Insights** + Request Assessment. Insights is a top-level link again (not inside Company).
Company dropdown: Who We Are, Our Story, Leadership, Careers, Contact. Mobile: Company group has Careers, Apply for a role and Contact; Insights is its own row.

### 17.3 Slower underline
`.link-underline` strip transition is now **1.1s** (was 0.55s) with the same direction rule: grows from the left on hover, leaves toward the right.

### 17.4 Glass navbar after scroll
- Past 40px of scroll the pill turns into frosted glass: `bg-white/45`, `backdrop-blur-2xl`, `backdrop-saturate-150`, 1px `white/60` border and a soft shadow, so page content blurs behind it instead of being covered by a solid white bar.
- It **expands** slightly instead of shrinking: max width 1100px to 1240px (0.7s eased) and height 76px to 70px (was 60px); the logo is 38px.
- Over the dark home hero (before scroll) it stays the clear `white/5` glass with a white logo plate.

---

## 18. Final Website Copy (client text) and Page Map

The client supplied the final copy for Pages 1 to 5. It is now in the site; edit text only in these places:

| Page | File | Notes |
| --- | --- | --- |
| Home, hero | `src/components/sections/Hero.tsx` | Pre-header "Data architecture and artificial intelligence"; H1 "Clear data. Better decisions."; buttons "Schedule a conversation" (`/contact`) and "View services" (`/solutions`). Alternative headlines supplied: "Make business decisions easier", "The right numbers, in time to matter.", "Decisions you can stand behind." |
| Home, partnerships | `PartnerStrip.tsx` | Logo marquee + Databricks and Oracle text columns |
| Home, why us | `WhyUs.tsx` | 3 numbered columns |
| Home, what we do | `SolutionGrid.tsx` + `src/content/solutions.ts` | 4 services as accordion |
| Home, pipeline | `MigrationDiagram.tsx` | Bronze, Silver, Gold |
| Home, process | `ProcessTimeline.tsx` | 4 steps |
| Home, compare | `CompareSection.tsx` | Traditional vs Flytics, 4 rows |
| Home, case studies | `SuccessStories.tsx` | **Placeholder** quote until real case studies exist |
| Home, final CTA | `CTABand.tsx` | "Let us talk about your data." |
| Services | `src/app/solutions/**` + `solutions.ts` | Page 2; `evidence` field shows a client line under a service |
| About | `src/app/about/page.tsx` | Page 3 |
| Leadership | `src/app/leadership/page.tsx` + `src/content/leadership.ts` | Page 4 (new). Two leaders: Nikunj Patel (CEO), Krishna Kant (Director, Sales & Partnerships); photos still to add |
| Contact | `src/app/contact/page.tsx`, `api/contact/route.ts` | Page 5; fields: name, work email, company, current tech stack, how can we help |
| Case Studies | `src/app/work/page.tsx` | Placeholder page with the Challenge, Solution, Result formula until studies are ready |

Navigation labels: **Services, Case Studies, Platforms, Industries, Company (Who We Are, Our Story, Leadership, Careers, Contact), Insights**. Business contact email: `services@flyticsglob.com`.

Sections not covered by the supplied copy were kept as they were: Industries, Platforms, Insights, Careers and the home Stats band. **Stats numbers and the old case-study data are sample figures and must be replaced with approved facts before launch.**

### 18.1 Current-page indicator in the navbar
The page you are on is shown by a **solid capsule** (navy gradient on light, white on the dark hero) that slides between links with a spring (`layoutId="navActive"`, stiffness 170, damping 26). It replaces the earlier orange dot. Hover uses a separate soft pill (`navHover`), hidden on the active link. Text colour fades over 0.5s; `aria-current="page"` is set. Company is active on About, Leadership, Careers and Contact.

### 18.2 Navbar hide / show (smooth)
- Implemented with Motion (`motion.header`, `animate` y and opacity), not a CSS transform transition: **hide 0.7s, show 0.9s**, ease `[0.22, 1, 0.36, 1]`, with a fade so it glides away instead of snapping.
- It also slides in once on first load.
- Direction is detected by **distance travelled** since the last direction change: hides after about 90px of downward scroll, returns after about 40px upward, and always shows above 150px. Tiny smooth-scroll steps can no longer make it flicker.
- Never hides while the mobile menu is open; open dropdowns close when it hides.
- Width change (1100px to 1240px) uses a 0.9s eased transition.

---

## 19. Hero Dashboard Visual and Aptos Font

### 19.1 Hero visual: analytics dashboard
The right side of the hero is now a **sample analytics dashboard**, clearly labelled "Sample data" (the figures are illustrative, never client results):
- Tab bar (Overview, Revenue, Pipeline).
- Three KPI tiles with sparklines and delta (Revenue, Forecast accuracy, Data freshness).
- Monthly trend chart: gridlines, month axis, gradient area + line that draws itself (blue = actual), then an orange dotted **forecast** continuing to the right with a pulsing current-point marker.
- Bottom row: animated donut ("Target met") and three channel progress bars.
- Floating chips: green pulsing "Live sync, Oracle to Databricks" and orange "Forecast, On track".
- Animation sequence (slow): card 0.7s, KPIs 1.0s+, trend line 1.3s to 3.3s, forecast 3.1s, donut 1.8s, bars 2.0s. The card floats gently (11s loop).
- Replace the sample numbers only with approved real figures and keep the "Sample data" label if they stay illustrative.

### 19.2 Font: Aptos
- Whole site uses **Aptos** (headings and body). Defined once in `globals.css` as `--font-aptos`; `--font-body`, `--font-heading` and the legacy `--font-sora` alias all point to it, so every `font-[family-name:var(--font-sora)]` heading now renders in Aptos.
- Stack: `Aptos, "Aptos Display", "Segoe UI Variable", "Segoe UI", Inter, system-ui, sans-serif`. Sora is no longer loaded; Inter stays only as the fallback.
- **Important:** Aptos is a Microsoft font, not on Google Fonts, and it is not downloaded by the site. It displays on devices that have it (Windows 11 and Microsoft 365 installs); other devices (macOS, Android, older Windows) show Inter. To show Aptos for everyone, buy or confirm a web-font licence from Microsoft, put the `.woff2` files in `public/fonts/` and register them with `next/font/local` in `src/app/layout.tsx`, then set `--font-aptos` to that font variable first in the stack.
