# CarePrep redesign concept

An independent, unofficial redesign concept for [careprep.ai](https://careprep.ai). It is not affiliated with or endorsed by CarePrep. The site has three pages: the landing page, a pricing page and a case study explaining the redesign. Patients, conversations, scores, student quotes and photos are illustrative.

## Running it

Requires Node.js 20 or later.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
npm run lint
npm run format   # Prettier over src/
```

## Folder structure

```
public/
  brand/          logo files
  case-study/     screenshots used on /case-study
  images/         photos and portraits
src/
  app/            routes (/, /pricing, /case-study), root layout, global styles and tokens
  components/
    layout/       header, footer, brand and concept tag
    motion/       scroll reveals and smooth scrolling
    product/      chat bubble and typing indicator
    ui/           button, chip, container
  features/
    hero/         landing hero, trust strip and the case replay (case-replay/)
    home/         remaining landing page sections
    offers/       plan card, FAQ, final call to action and pricing data
    pricing/      /pricing page
    case-study/   /case-study page
  lib/            site links and labels, motion values, metadata, shared hooks
```

## Stack

- Next.js 16 (App Router, static export) and React 19
- TypeScript
- Tailwind CSS 4 for tokens and type utilities, CSS Modules for component styles
- Motion for animation, Lenis for smooth scrolling
- Inter Variable via Fontsource, icons from Lucide
- ESLint and Prettier
