# Gold Coins Club & Resort — new website

A fresh, static website built to replace goldcoinsresort.in. No WordPress, no
plugins, no page builder, no database. Just fast HTML.

**38 pages. 2 KB of JavaScript. Nothing can go live with placeholder content in it.**

---

## Run it on your computer

You need **Node.js 20 or newer**. Download it from https://nodejs.org (take the
LTS version). Install it, then open Terminal (Mac) or Command Prompt (Windows).

```bash
cd path/to/goldcoins-web
npm install
npm run dev
```

Then open **http://localhost:4321** in your browser.

Leave that window running. Every time you save a change to a file, the browser
updates by itself.

To stop it, press `Ctrl + C` in the terminal.

### To see exactly what would go on the internet

```bash
npm run build      # builds the real site AND runs the pre-flight gate
npm run preview    # serves the built site at http://localhost:4321
```

---

## Where things live

```
src/config/site.ts     ← ALL business data. Phone, address, WhatsApp, capacities.
                          Nothing else in the project hardcodes these.
src/data/
  rooms.ts             ← the six room types: descriptions, sizes, prices, FAQs
  packages.ts          ← day outing package tiers and prices
  activities.ts        ← the activity list
  locations.ts         ← the nine area pages (Electronic City, Hosur Road…)
  faqs.ts              ← all 45 FAQs
  testimonials.ts      ← guest testimonials (currently empty, by design)
  driveTimes.ts        ← distances and drive times
src/pages/             ← one file per page
src/components/        ← reusable pieces (header, footer, buttons, forms)
src/styles/global.css  ← colours, fonts, spacing
public/images/         ← put photographs here
public/video/          ← put video here
public/_redirects      ← the old-URL → new-URL map. Never delete a line.
scripts/check-build.mjs← the pre-flight gate
```

**To change a price, a phone number or a capacity, you edit a data file — not a
page.** The change appears everywhere on the site at once.

---

## SEO — what is built in

| | |
|---|---|
| **Rendering** | Every page is complete static HTML. All copy, prices and FAQs are in the raw response with JavaScript disabled — so crawlers and AI assistants read everything. |
| **Keyword map** | `src/data/keywordMap.ts` assigns exactly ONE primary keyword per page. The gate **fails the build** if two pages target the same one. The old site had four pages fighting over "best resort in Bangalore". |
| **Titles & descriptions** | Unique on every page, length-checked. Duplicates are a build blocker. |
| **Headings** | Exactly one H1 per page, no skipped levels, checked on rendered HTML. |
| **Structured data** | `Resort` + `LodgingBusiness` with full NAP, geo, amenities and `containedInPlace`; `HotelRoom` + `Offer` per room; `Offer` per package; `EventVenue` per space with capacity; `Article` + `FAQPage` per blog post; `BreadcrumbList` sitewide. All validated as parseable JSON at build time. |
| **Internal linking** | The gate fails on orphan pages and flags any page with fewer than three outbound internal links. The drive-time table is a genuine hub linking all nine area pages. |
| **Images** | AVIF → WebP → JPEG with `srcset` at four widths, explicit dimensions (zero CLS), `fetchpriority` on the LCP image, lazy below the fold, descriptive alt on everything, and enforced SEO file names. |
| **Sitemap** | Generated from real routes, with crawl priority following revenue priority. Contains only indexable 200-status canonical pages. |
| **robots.txt** | Has the `Sitemap:` directive the old one lacked, plus explicit allows for GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot and Google-Extended. |
| **llms.txt** | A plain-text summary of the property at the root, for AI crawlers. |
| **Hyperlocal** | Nine area pages with genuinely unique content — real routes, real landmarks, per-area FAQs. Not spun templates, which Google penalises. |
| **Content** | Six cornerstone articles (1,200–1,800 words) targeting the winnable queries, each answer-first with FAQ schema and 5–13 internal links. |
| **Redirects** | Every old URL maps in one hop; the abandoned WooCommerce pages return 410 so Google drops them fast. |

---

## The pre-flight gate

This is the thing that stops the new site ever becoming the old one.

Run `npm run build` and it checks all 38 pages for:

- Lorem ipsum or any Latin placeholder text
- Any reference to `cozystay` or `loftocean` (the old theme vendor)
- The Swiss phone number `+41 22 …`
- US dollar prices
- "Fiji Surf", "snorkeling", "this island"
- `From /night` with no number
- Statistics reading `0 Acres`, `0 Rooms`, `0 Venues`
- Placeholder FAQ text
- `undefined` or `NaN` appearing on a page
- Pages with no `<h1>`, or more than one
- Missing or badly-sized page titles and descriptions
- Missing canonical tags
- Images with no alt text
- Broken structured data
- WhatsApp links containing a `+` (which breaks them)

**Blockers** stop the build. **Warnings** are the real content still owed —
they don't stop you testing, but `npm run build -- --strict` treats them as
fatal, and that is what runs before we switch the domain.

---

## What still needs real content

Run `npm run build` at any time to see the current list. Right now:

| | |
|---|---|
| Room rates | all six are "Rates on enquiry" |
| Day outing child rates | not set |
| Activity extra-cost prices | not set |
| Testimonials | none — the section hides itself until there are at least six |
| Photographs | 321 image slots showing an honest "photo needed" block with a description of the shot required |
| FAQ answers | 39 carry a `[[CONFIRM]]` marker where a real policy detail is needed |
| GPS coordinates | needed for schema and directions |
| Google Analytics ID | not connected |
| Enquiry form delivery | not connected — the form currently falls back to opening WhatsApp |

Every one of these is listed with who to ask in **What I Need From You**.

---

## Adding photographs — one command

**You never edit code to add a photograph.**

Every image slot on the site generates its own SEO file name automatically from
its alt text. `Guests in the swimming pool during a rain dance session` becomes
`guests-swimming-pool-rain-dance-session.jpg`. The site looks for exactly that
file, so dropping it in makes it appear.

```bash
npm run media
```

That one command:

1. Scans the built site and works out the exact file name every photograph needs
2. Writes **`PHOTO-BRIEF.md`** — the full shot list, grouped by folder, with the
   exact file name for each, sorted into three shooting priorities
3. Writes **`photo-slots.csv`** — the same thing for a spreadsheet
4. Processes anything in `raw/` — renames it to the SEO name, strips camera
   metadata, and generates **AVIF + WebP + JPEG at four widths each**
5. Regenerates the index so the site picks the photos up

**241 photographs are needed.** Priority 1 (the homepage, day outing, gallery and
the six room types) is what earns money first — start there.

Read `raw/README.txt` for the three ways to hand over files. Straight off the
camera is fine; the script does the renaming.

### Why this matters for SEO

The gate **fails the build** on any image called `IMG_4471.jpg`, `DSC_0093.jpg`,
`WhatsApp Image 2026-08-18.jpeg`, `Screenshot…`, `untitled`, `copy` or `final2`.
Descriptive, keyword-bearing, lowercase-hyphenated file names are not optional —
they are read by Google Images and by screen readers.

---

## Connecting the enquiry form

The form needs no server. Sign up free at https://web3forms.com, get an access
key, and paste it into `src/config/site.ts`:

```ts
export const FORMS = {
  accessKey: 'your-key-here',
  ...
}
```

Enquiries then arrive by email. Until that key is set, the form opens WhatsApp
with the enquiry pre-filled instead, so nothing is ever lost.

---

## Going live

See `GO-LIVE.md`. Short version: build with `--strict`, deploy the `dist/`
folder to Cloudflare Pages (free), verify the redirects, then point the domain.
The old site stays up until the moment you switch.
