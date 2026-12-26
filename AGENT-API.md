# Component API reference — read before writing any page

Project root: `/home/claude/goldcoins-web`. Astro 5 + Tailwind 4. Static output.
Build with: `npx astro build`

## Aliases
`@layouts/`, `@components/`, `@config/site`, `@styles/`
Data files are imported with RELATIVE paths from `src/pages/...`, e.g.
`import { ROOMS } from '../data/rooms';` (adjust `../` depth per folder).

## Page shell — every page starts like this
```astro
---
import Base from '@layouts/Base.astro';
import SectionHeader from '@components/SectionHeader.astro';
import Btn from '@components/Btn.astro';
import Figure from '@components/Figure.astro';
import Accordion from '@components/Accordion.astro';
import CtaBand from '@components/CtaBand.astro';
import Breadcrumbs from '@components/Breadcrumbs.astro';
import StatStrip from '@components/StatStrip.astro';
import Hero from '@components/Hero.astro';
---
<Base
  title="50-60 chars"
  description="140-155 chars"
  waContext="day-outing"
  breadcrumbs={[{name:'Home',href:'/'},{name:'Day Outing',href:'/day-outing/'}]}
  schema={[ /* optional JSON-LD objects, no @context needed */ ]}
>
  ...sections...
  <CtaBand context="day-outing" />
</Base>
```

## Components

**`<Base>`** props: `title` (req), `description` (req), `ogImage?`, `noindex?`,
`waContext?` one of `general|day-outing|corporate|wedding|birthday|family|brunch|photoshoot|stay`,
`schema?` (object or array), `breadcrumbs?` `{name,href}[]`.
Base already renders header, footer, WhatsApp FAB, sticky mobile bar and Resort schema. Do not re-add them.

**`<Hero h1 sub? poster? video? posterAlt? height?>`** — `height` is `full|tall|mid`.
Slots: `<Fragment slot="cta">` and `<Fragment slot="stats">`. Use `height="tall"` or `"mid"` on inner pages.
Omit `poster` when there is no photograph — it renders an honest "photo needed" block.

**`<SectionHeader eyebrow? title intro? align? level?>`** — `level` 2 or 3.

**`<Btn href? variant? size? external? dataContext? dataPlacement?>`**
variants: `primary | secondary | light | whatsapp`. `light` is for dark backgrounds.
For WhatsApp always: `<Btn href={waLink('day-outing')} variant="whatsapp" external dataContext="day-outing" dataPlacement="hero">WhatsApp us</Btn>`

**`<Figure src? alt label? ratio? priority? class?>`** — `ratio` like `"4/3"`, `"3/2"`, `"16/9"`.
ALWAYS omit `src` (no photos supplied yet) and write a genuinely descriptive `alt` that doubles as the photography brief. e.g. `alt="Guests in the swimming pool during a rain dance session"`.

**`<Accordion items={[{q,a}]} />`** — strip any `[[CONFIRM]]` marker before passing:
`f.a.replace('[[CONFIRM]]','').trim()`

**`<StatStrip stats={[{value,label}]} light? />`** — automatically hides any item whose value is
PENDING/0/undefined. Never render a zero manually.

**`<Breadcrumbs items={[{name,href}]} light? />`**

**`<DriveTimeTable limit? />`** — `@components/DriveTimeTable.astro`

**`<CtaBand title? text? context? />`** — closing band. Put one at the end of every page.

**`<EnquiryForm defaultOccasion? />`** — `@components/EnquiryForm.astro`

## Config imports
```ts
import { SITE, CONTACT, ADDRESS, PROPERTY, VENUES, VENUE_POLICIES, CATERING,
         waLink, waRoomLink, waPackageLink, waAreaLink, formatINR, isPending } from '@config/site';
```
`PROPERTY` has: establishedYear, rooms, acres, eventSpaceSqft, restaurants, guestsHostedPerYear,
checkIn, checkInDisplay, checkOut, checkOutDisplay, minCheckInAge, dayOutTimings, parking.
`VENUES` is an array of `{slug,name,seated,floating,areaSqft,suitableFor[]}`.
`VENUE_POLICIES` is `{label,allowed}[]`.

## Data imports (relative paths)
`../data/rooms` → `ROOMS`  · `../data/packages` → `PACKAGES`
`../data/locations` → `LOCATIONS` · `../data/faqs` → `FAQS`
`../data/activities` → `ACTIVITIES` · `../data/testimonials` → `TESTIMONIALS`
`../data/driveTimes` → `DRIVE_TIMES`
Read `src/data/types.ts` for the exact shapes.

## HARD RULES
1. NEVER render a price, size or capacity without guarding with `isPending()`. If pending, show
   "Price on enquiry" or omit the element entirely. NEVER output 0, blank, or "From /night".
2. Exactly ONE `<h1>` per page — it lives in `<Hero>`. Everything else is h2/h3. Never skip levels.
3. `title` 50–60 characters, `description` 140–155 characters. Count them. A build gate enforces this.
4. Never invent prices, timings, policies or facilities. Where a real value is unknown, write copy
   that is true without it, or use the `[[CONFIRM]]` marker in body copy.
5. Tone: warm, specific, confident. Lead with the concrete fact, then the feeling. Never "nestled in
   nature's embrace", never "a perfect getaway awaits". Indian/British English.
6. Utility classes: `wrap`, `wrap-wide`, `section`, `section-sm`, `prose-col`, `card`, `eyebrow`,
   `reveal` (scroll animation — never above the fold).
   Alternate section backgrounds with `style="background: var(--color-canvas-alt)"` and
   `style="background: var(--color-forest); color:#fff"` for dark bands.
7. Never place three text blocks consecutively — alternate with imagery.
8. Every page ends with `<CtaBand />`.
9. All internal links end with a trailing slash.
