# Qualient: Lead Generation Website

A premium, conversion-focused marketing site for a lead generation company, built with Next.js (App Router), React, TypeScript, Bootstrap 5 (grid/utilities via SCSS), CSS Modules, Lucide icons and Framer Motion.

> **Brand placeholder:** "Qualient" is a placeholder name. Change it in `src/content/site.ts` (plus `public` assets and `src/app/icon.svg` if you rebrand the mark).

## Quick start

```bash
npm install
cp .env.example .env.local   # then edit values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 20.9 or newer.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live domain. Used for canonical URLs, sitemap, robots and Open Graph. |
| `ENQUIRY_WEBHOOK_URL` | Optional. Enquiry form submissions are POSTed here as JSON (Zapier, Make, Slack, HubSpot, a CRM endpoint…). Without it, submissions are logged to the server console. |

## Sitemap

```
/                         Home: value proposition, qualification framework, services, proof of process
/services                 Overview + comparison table
/services/[slug]          5 service pages (inbound leads, live transfers, appointments, B2B outbound, reactivation)
/industries               Overview
/industries/[slug]        6 industry pages (mortgage, insurance, real estate, home services, solar, B2B)
/how-it-works             Onboarding phases + delivery integrations
/lead-quality             Qualification gates, verification stack, replacement policy, compliance FAQ
/pricing                  Engagement models + price factors
/about                    Positioning, principles, contact details
/contact                  Two-step enquiry form (prefills from ?intent=sample|call&industry=…&service=…)
/privacy, /terms          Legal templates
/api/enquiry              Form endpoint (validation, honeypot, rate limit, webhook forwarding)
/sitemap.xml, /robots.txt, /opengraph-image   Generated automatically
```

## Editing content

Everything content-related lives in `src/content/`:

- `site.ts`: company name, contact details, hours, social links, **and optional trust content**
- `services.ts`: services, deliverables, steps, FAQs
- `industries.ts`: industries, lead types, criteria
- `common.ts`: qualification gates, process steps, engagement models, homepage FAQ

### Before going live, replace the placeholders

Search the project for `[` and `example.com`. In particular:

- Contact email, phone, address, hours and legal name in `site.ts`
- The company story on `/about`
- Privacy policy and terms. These are **templates**; have them reviewed by counsel.
- Policy statements (exclusivity, replacement policy, response time) must match your real service agreements.

### Trust content (hidden until filled)

`site.testimonials`, `site.clientLogos` and `site.stats` are empty on purpose, and their sections don't render while empty. The site never shows invented proof. Add real, verifiable entries and they appear.

Dashboards, lead records and charts are **illustrative UI** and are labelled as such on the page.

## Project structure

```
src/
  app/                 Routes, metadata, sitemap/robots/OG, API route, self-hosted fonts
  components/
    layout/            Header (mega menu + mobile drawer), Footer, MotionProvider
    sections/          PageHero, CtaBand, Faq, ProcessTimeline, EngagementModels, Testimonials
    visuals/           HeroVisual, QualificationExplorer, Dashboard, LeadRecord, ServiceVisual
    forms/             EnquiryForm (two-step, client + server validation)
    ui/                ButtonLink, Logo, Reveal, SectionHeading
  content/             All editable copy and configuration
  lib/                 SEO helper, shared form validation, icon map
  styles/              Global tokens + Bootstrap layers, SCSS mixins
```

## Notes

- **Design system:** tokens are CSS custom properties in `src/styles/globals.scss` (`--q-*`). Typography: Manrope (display), Inter (body), Instrument Serif italic (editorial accents). Fonts are self-hosted and licensed under the SIL Open Font License, so the build doesn't call Google Fonts.
- **Performance:** every page is statically prerendered except the API route. Hero content animates with pure CSS, so it never waits for JavaScript. Scroll reveals only hide content once JavaScript is running, and they respect `prefers-reduced-motion`.
- **SEO:** each page has a unique title, description, canonical URL and Open Graph/Twitter tags. Structured data covers Organization, BreadcrumbList, Service and FAQPage.
- **Accessibility:** skip link, semantic landmarks, keyboard-operable menus, tabs and accordion, labelled form fields with inline errors, and visible focus styles.
- **Rate limiting** in `/api/enquiry` is in-memory. On multi-instance hosting, move it to a shared store (for example Redis or Upstash).
