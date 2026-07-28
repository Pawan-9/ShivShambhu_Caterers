# Shri Shivshambhu Caterers — Website

Premium catering business website. Structured for an MVP-first build so the
site can go live fast, then grow.

## Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── layout.tsx       # Root layout: Navbar + Footer + WhatsApp button
│   ├── page.tsx         # Home page
│   ├── about/
│   ├── services/
│   ├── menu/
│   ├── contact/
│   └── quote/
├── components/
│   ├── navbar/          # Sticky navbar
│   ├── footer/
│   ├── home/            # Home page sections (Hero, ServicesGrid, etc.)
│   ├── forms/           # ContactForm, QuoteForm
│   └── ui/              # Shared small components (WhatsAppButton, buttons, cards)
├── data/                # Static content: services.ts, menu.ts, business.ts
├── lib/                 # Shared utilities
├── types/               # Shared TypeScript types
└── styles/globals.css   # Tailwind entry point
```

## Phased Plan

### Phase 1 — MVP (ship this first)
- Home, About, Services (top 3), Menu (2 categories), Contact
- WhatsApp floating button + simple contact form (email notification is enough —
  no database needed yet)
- Deploy to Vercel with a free subdomain, share with real customers

### Phase 2 — Growth
- Gallery with real event photos
- Testimonials section
- Quote request form backed by a database (Supabase + Prisma)
- Remaining service types (Birthday, Housewarming, Outdoor, Live Counters)
- Remaining menu categories (South Indian, Chinese, Gujarati, Marwadi)

### Phase 3 — Admin
- Login-gated admin dashboard to edit gallery/menu/testimonials without code
- Only worth building once Phase 1–2 content is stable and being updated often

## What's filled in vs. left as TODO
Every file has real Next.js/TypeScript structure, but content (copy, images,
real phone/WhatsApp numbers, exact menu items) is left as `// TODO` — that's
the business info piece to fill in next.

## Before running
This scaffold assumes `next`, `react`, `tailwindcss`, `typescript` etc. get
installed via `npm install` on a machine with internet access — this
sandbox doesn't have network access to run that step for you.
