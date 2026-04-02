# Handoff — Crimson Tide Clean & Coat

## What This Is

A production-ready single-page marketing website for Crimson Tide Clean & Coat, a painting and pressure washing service in Galax, VA.

**Stack:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide Icons

## How to Edit Content

**All editable business content lives in one file:** `src/lib/constants.ts`

- Company name, phone, service area
- Service descriptions and list items
- Process steps
- FAQ questions and answers
- Service area towns
- Navigation links

To add/change content, edit that file. No CMS, no database.

## What Still Needs Client Input

These items were **omitted from the live site** because they could not be verified. Add them when available:

| Item | Where to Add | File |
|------|-------------|------|
| Business email | `BUSINESS.email` in constants.ts, Contact section | `src/lib/constants.ts`, `src/components/Contact.tsx` |
| Physical address | `BUSINESS.address` in constants.ts, schema, footer | `src/lib/constants.ts`, `src/app/page.tsx` |
| Business hours | Contact section, schema | `src/components/Contact.tsx`, `src/app/page.tsx` |
| Owner name | About section (if added) | — |
| License/insurance info | Why Us section, schema | `src/components/WhyUs.tsx` |
| Google review link | Can add review CTA | — |
| Social media URLs | Footer | `src/components/Footer.tsx` |
| Real project photos | Replace placeholder sections | Throughout |
| Logo image file | Header, favicon | `src/components/Header.tsx`, `public/` |
| Specific paint brands | Services section | `src/lib/constants.ts` |
| Warranty details | FAQ section | `src/lib/constants.ts` |

## Form Handling

The contact form currently shows a success message on submit but **does not send data anywhere**. To make it functional:

1. **Option A — Formspree/Formspark**: Add a form action URL
2. **Option B — Next.js API route**: Create `src/app/api/contact/route.ts` with email sending (Resend, SendGrid, etc.)
3. **Option C — Netlify/Vercel Forms**: Add form attributes for platform form handling

## Deployment

The site is deployed on Vercel. Any push to `main` triggers automatic deployment.

- **Dev:** `npm run dev` → http://localhost:3000
- **Build:** `npm run build`
- **Lint:** `npm run lint`

## Custom Domain

To connect a custom domain:
1. Go to Vercel project settings → Domains
2. Add your domain (e.g., crimsontidecleancoat.com)
3. Update DNS records as instructed by Vercel

## Analytics

All key CTAs have `data-track` attributes. To enable tracking:
1. Install your analytics package
2. Wire up the `trackEvent` function in `src/lib/tracking.ts`

## SEO Notes

- JSON-LD schema for LocalBusiness and FAQPage are on the homepage
- Meta titles target "Painting & Pressure Washing in Galax, VA"
- Sitemap and robots.txt are auto-generated
- Do NOT add fake review stars or aggregate ratings to schema
