# Hallmark Car Shades & Canopies: Website

A fast, SEO-first website for a Nairobi company that designs, supplies and installs car parking shades, shade nets, shade sails, carports, canopies, pergolas and tensile structures across Kenya and East Africa.

Built with **Next.js (App Router) + TypeScript + Tailwind CSS**. Every page is pre-rendered as static HTML at build time. The only server code is the quote-form email endpoint (`/api/quote`).

---

## 1. Before you launch: fill in the placeholders

Search the project for `[PLACEHOLDER]` and replace each one with real information. **Never publish invented reviews, client names, prices or certifications.**

| What | Where |
|---|---|
| Business name, phone, WhatsApp, email, address, map location, hours, stats, warranty, colours, team | `content/site.json` |
| Price ranges for the calculator | `content/prices.json` |
| Real Google reviews and client logos (with permission) | `content/reviews.json` |
| Real projects and photos (replace the 6 samples) | `content/projects.json` + `public/images/` |
| Service page copy | `content/services.json` |
| Location page copy | `content/locations.json` |
| FAQ answers (warranty, payment, site visit fee) | `content/faqs.json` |
| Logo | `components/Logo.tsx` and `app/icon.svg` (a simplified web version of the Hallmark sign; swap in a designer SVG if you have one) |
| Link-preview image for WhatsApp/Facebook | `app/og.png/route.tsx` (or a real photo, see below) |
| Domain, Google Analytics, Search Console, email delivery | Environment variables (`.env.example`) |

To see yellow **owner notes** that flag missing content, add `SHOW_OWNER_NOTES=true` to `.env.local` and run `npm run dev`. They are off by default and never appear on the live site.

### NAP consistency (Google Business Profile)

Your **N**ame, **A**ddress and **P**hone in `content/site.json` appear in the header, footer, contact page and LocalBusiness schema. Make them match your Google Business Profile **exactly**, character for character.

---

## 2. Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
cp .env.example .env.local     # then edit the values
npm run dev                    # open http://localhost:3000
```

`npm run dev` and `npm run build` write to **separate folders** (`.next-dev` and `.next`), so you can keep the dev server running while building. If the dev server ever acts strangely, stop it, delete the `.next-dev` folder and start it again.

Other commands:

```bash
npm run build      # production build (also checks for errors)
npm start          # run the production build locally
npm run typecheck  # TypeScript check
npm run placeholders  # regenerate placeholder illustrations
```

---

## 3. Editing content (no coding needed)

All content lives in the `content/` folder as JSON and Markdown files. Edit them in any text editor, or directly on GitHub (click the file, then the pencil icon). After you save and push, Vercel/Netlify rebuilds the site automatically in about 1–2 minutes.

**JSON tips:** keep the quotes and commas exactly as they are. Text goes inside `"double quotes"`. Every item in a list except the last needs a comma after it. If the build fails after an edit, a missing comma or quote is the usual cause. Paste the file into [jsonlint.com](https://jsonlint.com) to find it.

You can use these tokens in any content text; they are replaced automatically:
`{{name}}` (business name), `{{installTime}}`, `{{warranty}}`, `{{year}}` (the current year).

In service and FAQ text you can write `**bold**` and `[link text](/page-url)`.

### Update prices

Open `content/prices.json`:

- `perCarMin` / `perCarMax`: price range per car in KSh for each design, numbers only, e.g. `45000`.
- `fabrics[].multiplier`: e.g. `1.3` means PVC costs 30% more than shade net.
- `volumeDiscounts[].multiplier`: e.g. `{ "minCars": 10, "multiplier": 0.9 }` gives 10% off from 10 cars.
- `counties[].multiplier`: e.g. `1.15` adds 15% for transport to that county.

While any needed value is `null`, the calculator shows **"Price on request"** instead of a range, but still sends the visitor's full spec to your WhatsApp.

### Update contact details

Edit `content/site.json`. `phone` is used for tap-to-call (`+2547…`); `whatsapp` is the same number without `+` (`2547…`); `phoneDisplay` is how it's shown on the page.

### Add a service

Add a new object to `content/services.json` (copy an existing one and change every field). Give it a unique `slug`, e.g. `"slug": "solar-carports"`. The page appears at `/solar-carports`, and it's added to the menu, footer, sitemap and quote form automatically.

- `features` can include `"colourPreview"`, `"calculator"` and `"beforeAfter"`.
- `projectServices` lists which projects' `service` values to show on the page.
- Set `"parent": "car-parking-shades"` for car-shade sub-types (adds a breadcrumb).

### Add a location page

Add an object to `content/locations.json`. The page appears at `/car-parking-shades/<slug>`, e.g. `/car-parking-shades/eldoret`. **Write a unique intro and local note for each town.** Copy-pasted text with only the town name changed can hurt your Google ranking. Suggested next pages: Eldoret, Thika, Kiambu, Naivasha, Nyeri, Machakos, Ruiru, Syokimau, then Kampala, Dar es Salaam and Kigali.

### Add a project

1. Put photos in `public/images/projects/` (JPG or WebP, about 1600px wide, under 500 KB each). Next.js automatically serves smaller AVIF/WebP versions to phones.
2. Add an object to `content/projects.json` with `"sample": false`.
3. `type` must be one of: `residential`, `commercial`, `schools`, `hospitals`, `churches`, `malls`.
4. `location` should match a location `slug` (e.g. `"nairobi"`) so the project appears on that location page and in the filter.
5. Write descriptive `alt` text for every photo, e.g. *"Green cantilever car parking shade for 6 cars in Kitengela"*.

Delete the sample projects once you have real ones.

### Add a blog post

Create a new file in `content/blog/`, e.g. `content/blog/best-shade-net-percentage.md`:

```markdown
---
title: "Best Shade Net Percentage for Car Parking"
description: "One or two sentences for Google results (max ~155 characters)."
date: "2027-01-15"
updated: "2027-01-15"
author: "Your Name"
image: "/images/blog/shade-net-percentage.jpg"
imageAlt: "Close-up of 90% black shade net over a car park"
relatedServices: ["shade-nets", "car-parking-shades"]
---

Your article in Markdown. Use ## for headings, **bold**, [links](/shade-nets), lists and tables.
```

The URL is the file name: `/blog/best-shade-net-percentage`. Suggested next posts: *Best Shade Net Percentage for Car Parking* and *How to Choose a Carport for Your Home in Kenya*.

### Replace the placeholder images

The `public/images/placeholders/*.svg` illustrations are labelled "PLACEHOLDER". Replace them with real photos and update the image paths in the content files. For the home hero, edit `app/page.tsx` (search for `hero.svg`). To use a short muted looping video instead, replace the `<Img>` there with:

```tsx
<video autoPlay muted loop playsInline poster="/images/hero.jpg" className="absolute inset-0 -z-10 h-full w-full object-cover">
  <source src="/videos/hero.mp4" type="video/mp4" />
</video>
```

Keep the video under about 2 MB and 10 seconds so mobile visitors on slower data still get a fast page.

---

## 4. Deploy

### Vercel (recommended)

1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import the repo. The defaults are correct.
3. Under **Settings → Environment Variables**, add the variables from `.env.example`.
4. Under **Settings → Domains**, add your domain (e.g. `www.yourdomain.co.ke`) and follow the DNS instructions from your `.co.ke` registrar.

### Netlify

1. Push to GitHub, then on [netlify.com](https://netlify.com) choose **Add new site → Import an existing project**.
2. Netlify detects Next.js automatically (build command `npm run build`). The `/api/quote` route runs as a Netlify Function.
3. Add the environment variables under **Site configuration → Environment variables**.

### Quote form email

Leads are emailed with [Resend](https://resend.com) (the free tier is enough for a small business):

1. Create an account, verify your domain, and create an API key.
2. Set `RESEND_API_KEY`, `LEAD_TO_EMAIL` (where leads go; separate several addresses with commas) and `LEAD_FROM_EMAIL` (an address on your verified domain).

Until these are set, form submissions are logged to the server log (Vercel → Logs) and visitors also get a **Send via WhatsApp** button, so leads still reach you.

---

## 5. SEO and analytics setup

**What's already built in**

- A unique `<title>`, meta description, H1 and canonical URL on every page
- JSON-LD schema: `HomeAndConstructionBusiness` (a type of LocalBusiness) with address, geo, hours and every county served; `Service` on service and location pages; `FAQPage`; `BreadcrumbList`; `Article` on blog posts; and `AggregateRating`/`Review`, but only once real reviews are added
- `/sitemap.xml` and `/robots.txt`, generated automatically from the content files
- Open Graph and WhatsApp link previews (`/og.png`)
- Internal linking: every service page links to all location pages and related projects; every location page links to every service

**After launch**

1. **Google Search Console:** add your domain property, choose the *HTML tag* method, and copy only the `content="…"` value into `NEXT_PUBLIC_GSC_VERIFICATION`. Redeploy, click **Verify**, then submit `https://yourdomain/sitemap.xml`.
2. **Google Analytics 4:** create a property and put the `G-XXXXXXX` ID in `NEXT_PUBLIC_GA_ID`. The site sends these events:
   - `whatsapp_click`: any WhatsApp button
   - `call_click`: any tap-to-call link
   - `generate_lead`: quote form submitted, "Send via WhatsApp" from the form, or the calculator spec sent

   In GA4, go to **Admin → Events** and mark all three as **key events** (conversions).
3. **Google Business Profile:** use the same name, address and phone as the website, set the website URL, choose categories (for example *Awning supplier*, *Shade structure supplier*, *Carport and pergola builder*), and upload real project photos regularly.
4. **Check performance:** run [PageSpeed Insights](https://pagespeed.web.dev) on the live URL. With real photos, keep each image under about 500 KB before upload.

---

## 6. Project structure

```
app/                     Pages (App Router)
  page.tsx               Home
  [service]/             Service pages: /shade-nets, /shade-sails, …
  car-parking-shades/    Hub page + [location] pages: /car-parking-shades/nairobi
  projects/, blog/       Index + [slug] detail pages
  car-shade-prices/      Price calculator
  get-a-quote/, faq/, about/, contact/, services/, locations/
  api/quote/route.ts     Quote-form email endpoint
  sitemap.ts, robots.ts, og.png/  SEO files
components/              UI components (Header, Footer, QuoteForm, PriceCalculator, …)
content/                 ← all editable content (JSON + Markdown)
lib/                     Content loading, SEO and schema helpers
public/images/           Images
scripts/                 Placeholder image generator
```
