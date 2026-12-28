# Jahid Musalman — Personal Portfolio Website

A responsive, production-ready personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **SCSS Modules**, **Zod**, and the **Resend Email API**, implementing the *Noxfolio Obsidian & Lime* Google Stitch design system (`#131313` dark canvas, `#1F1F1F` surface cards, `#C9F31D` electric lime accent, and `Geist` / `DM Sans` / `Geist Mono` typography).

---

## Features & Pages

- **Home (`/`)**: Hero with masked animated role titles (`Full-Stack Dev`, `MERN Builder`, `UI/UX Designer`, `Video Editor`, `BCSIT Student`), concentric studio portrait frame, Resume preview modal, About preview, Education & Learning Milestones, Multidisciplinary Focus Areas, Technical Skills & Stack grid, Selected Focus & Works showcase with category filtering, Career Vision, and Contact CTA.
- **About Me (`/about`)**: Personal introduction, BCSIT academic background at Medhavi College, Nepal, learning philosophy, technical interests, and career goals.
- **Services & Skills (`/services`)**: Core disciplines (Frontend, Backend, Full-Stack, UI/UX & Product Design, Responsive Web Design, Creative Media Production) and organized tool categories (`Web & Full-Stack`, `Design & Media`, `Systems & Exploring`).
- **Projects (`/projects`)**: Centralized project gallery driven by `data/projects.ts` with category filters (`All Projects`, `Full-Stack`, `UI/UX Design`, `Video & Motion`), editable placeholder slots for repository/Figma/demo links, and interactive project/reel inspection modals.
- **Contact (`/contact`)**: Accessible contact form backed by `POST /api/contact` with client + server Zod validation, spam honeypot protection, loading/disabled states, and Resend HTML email delivery with `replyTo` set to the visitor's email.
- **SEO & Performance**: Route-specific Next.js Metadata API (`title`, `description`, `keywords`, canonical URLs, Open Graph, Twitter cards), `app/sitemap.ts`, `app/robots.ts`, Schema.org `Person` JSON-LD (`components/seo/PersonJsonLd.tsx`), optimized `.webp` images via `next/image`, and vector/ICO favicons.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** SCSS & SCSS Modules (`styles/variables.scss`, `styles/mixins.scss`, `styles/breakpoints.scss`)
- **Validation & Email:** Zod, Resend (`resend`)
- **Tools:** Git, GitHub, npm, Sharp (image optimization)
- **Hosting:** Vercel + custom `.com.np` domain (`register.com.np`)

---

## Project Structure

```text
.
├── app/
│   ├── about/page.tsx
│   ├── api/contact/route.ts
│   ├── contact/page.tsx
│   ├── projects/page.tsx
│   ├── services/page.tsx
│   ├── globals.scss
│   ├── icon.svg
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   ├── layout/
│   │   ├── Footer.tsx & Footer.module.scss
│   │   └── Navbar.tsx & Navbar.module.scss
│   ├── sections/
│   │   ├── AboutPreview.tsx & .module.scss
│   │   ├── ContactCTA.tsx & .module.scss
│   │   ├── FeaturedProjects.tsx & .module.scss
│   │   ├── Hero.tsx & .module.scss
│   │   ├── JourneySection.tsx & .module.scss
│   │   ├── ProjectsGalleryClient.tsx
│   │   ├── ServicesOverview.tsx & .module.scss
│   │   ├── Skills.tsx & .module.scss
│   │   └── VisionSection.tsx & .module.scss
│   ├── seo/PersonJsonLd.tsx
│   ├── ui/
│   │   ├── BrandIcons.tsx
│   │   ├── Button.tsx & .module.scss
│   │   ├── Icon.tsx
│   │   ├── ProjectCard.tsx & .module.scss
│   │   ├── ProjectInspectorModal.tsx & .module.scss
│   │   └── ResumeModal.tsx & .module.scss
│   └── ContactForm.tsx & .module.scss
├── data/
│   ├── personal.ts
│   ├── projects.ts
│   └── skills.ts
├── lib/
│   ├── resend.ts
│   └── validation.ts
├── public/
│   ├── images/*.webp
│   └── favicon.ico
├── styles/
│   ├── breakpoints.scss
│   ├── mixins.scss
│   └── variables.scss
├── .env.example
├── .env.local
├── .gitignore
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started Locally

### Prerequisites

- **Node.js** `>= 20.9` (Node 20 LTS or newer)
- **npm** `>= 10`
- **Git**

### 1. Clone and Install

```bash
git clone <your-github-repository-url>
cd jahid-portfolio
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` (already templated for local use; `.env.local` is ignored by Git in `.gitignore`):

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
RESEND_API_KEY=re_your_resend_api_key
CONTACT_TO_EMAIL=your-email@example.com
CONTACT_FROM_EMAIL=Portfolio Contact <hello@yourdomain.com>
```

> **Security rule:** Never commit `.env.local` or expose `RESEND_API_KEY` inside any `NEXT_PUBLIC_` variable.

### 3. Run Development Server & Production Build

```bash
# Development server (http://localhost:3000)
npm run dev

# Type check & lint
npm run typecheck
npm run lint

# Production build & local preview
npm run build
npm run start
```

### 4. Replace Editable Placeholders

Before deploying publicly, update the placeholder entries marked `[Placeholder]` in:
- `data/personal.ts` (contact email, phone number, GitHub/Discord links, BCSIT start/expected graduation dates)
- `data/projects.ts` (verified GitHub repo URLs, live demo URLs, Figma links, and video demo reel URLs)

---

## Resend Email Setup & Domain Verification

The contact form (`/api/contact`) uses **Resend** to deliver inquiries directly to your inbox with the visitor's email set as `replyTo`.

1. **Create a Resend Account:** Sign up at [https://resend.com](https://resend.com).
2. **Verify a Sending Domain (Required for Production):**
   - Do **not** assume an unverified `CONTACT_FROM_EMAIL` domain can deliver emails in production.
   - In the Resend Dashboard, go to **Domains → Add Domain** and enter your domain (e.g., `yourdomain.com.np` or a subdomain like `mail.yourdomain.com.np`).
   - Resend will generate DNS records (DKIM `TXT`, SPF `MX` / `TXT`) for that domain. Add the **exact** records Resend shows to your DNS provider and wait for Resend to mark the domain as **Verified**.
   - *(Note: For initial local testing only, Resend provides an onboarding test sender `onboarding@resend.dev` that can only send to your own verified Resend account email.)*
3. **Create an API Key:**
   - Go to **API Keys → Create API Key**, give it **Sending access**, and copy the `re_...` key.
4. **Update Environment Variables:**
   - Set `RESEND_API_KEY` to your key.
   - Set `CONTACT_TO_EMAIL` to your personal inbox email.
   - Set `CONTACT_FROM_EMAIL` to an address on your **verified** Resend domain, e.g. `Portfolio Contact <hello@yourdomain.com.np>`.

---

## Deploying to GitHub & Vercel

### 1. Push to GitHub

Verify `.env.local` is not staged (`git status` should not list `.env.local`), then commit and push:

```bash
git init
git add .
git commit -m "feat: initial personal portfolio website"
git branch -M main
git remote add origin <your-github-repo-url>
git push -u origin main
```

### 2. Deploy on Vercel

1. Sign in to [https://vercel.com](https://vercel.com) and click **Add New → Project**.
2. Import your GitHub repository. Vercel automatically detects Next.js (`npm run build`).
3. Open **Settings → Environment Variables** (or configure them during import) and add:
   - `NEXT_PUBLIC_SITE_URL` = `https://your-production-domain.com.np`
   - `RESEND_API_KEY` = `re_...`
   - `CONTACT_TO_EMAIL` = `your-inbox@example.com`
   - `CONTACT_FROM_EMAIL` = `Portfolio Contact <hello@your-verified-domain>`
4. Click **Deploy**. After updating environment variables later, trigger a **Redeploy** so changes take effect.

---

## Connecting Your `.com.np` Domain from `register.com.np`

1. In your Vercel project, go to **Settings → Domains → Add** and enter your domain (e.g., `jahidmusalman.com.np` and `www.jahidmusalman.com.np`).
2. Vercel will display the **exact DNS records** required for your domain (`A` / `CNAME` records or Vercel nameservers, depending on your setup).
3. If your DNS is hosted via a DNS provider connected to `register.com.np`, or via `register.com.np`'s primary/secondary nameserver configuration:
   - **If updating nameservers at `register.com.np`:** Point the domain's Primary and Secondary Name Servers in `register.com.np` to the nameservers shown by your DNS host or Vercel DNS (note `.com.np` nameserver updates undergo manual review by Mercantile Communications and may take 24–48 hours).
   - **If managing DNS records directly with your DNS host:** Add the **exact** `A` and `CNAME` records displayed in your Vercel Domains dashboard (never copy guessed IP addresses).
4. Once DNS propagates, return to Vercel **Settings → Domains** to confirm **Valid Configuration** and automatic HTTPS certificate provisioning.

---

## Google Search Console Readiness & Verification

The website ships with unique metadata per route, canonical URLs, JSON-LD `Person` schema, `robots.txt` (`/robots.txt`), and `sitemap.xml` (`/sitemap.xml`). Once your custom domain is live:

1. Open [Google Search Console](https://search.google.com/search-console/) and click **Add Property**.
2. Choose **Domain** (recommended, covers all subdomains and protocols) and enter your custom domain (e.g. `yourdomain.com.np`).
3. Copy the **DNS `TXT` verification record** displayed by Google Search Console and add that exact `TXT` record in your DNS provider. Click **Verify** once propagated.
4. In the left sidebar, open **Sitemaps**, enter `sitemap.xml` (so the full URL resolves to `https://yourdomain.com.np/sitemap.xml`), and click **Submit**.
5. Use **URL Inspection** at the top of Search Console to inspect your homepage (`https://yourdomain.com.np/`) and click **Request Indexing** (repeat for `/about`, `/services`, `/projects`, and `/contact` if desired).
6. Monitor **Indexing → Pages** and **Core Web Vitals / Performance** over the following days to track crawl status and search impressions.
