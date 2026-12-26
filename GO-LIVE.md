# Going live — the checklist

Do not switch the domain until every line here is ticked. The old site stays
online and untouched the whole time, so there is no risk in taking this slowly.

---

## Stage 1 — Content complete

- [x] Room rates entered in `src/data/rooms.ts` (three room types are deliberately "price on request")
- [x] Day outing package prices and child rates in `src/data/packages.ts`
- [x] Activity list confirmed in `src/data/activities.ts` — nothing is extra-cost except adventure add-ons quoted on the day
- [ ] Venue areas in sq ft for the Banquet Hall and Glass House (capacities are done)
- [x] `PROPERTY.acres`, `restaurants`, `guestsHostedPerYear` filled in `src/config/site.ts`
- [x] GPS coordinates of the gate in `ADDRESS.latitude` / `ADDRESS.longitude`
- [x] All `[[CONFIRM]]` markers in `src/data/faqs.ts` and `src/data/rooms.ts` resolved
- [x] 12 real testimonials in `src/data/testimonials.ts`, each with a name, occasion and date
- [x] Real menus written into `/dine/` and `/sunday-brunch/`
- [ ] Founder story written into `/about/` (short version done; fuller story awaited)
- [ ] Legal pages reviewed — cancellation windows, advance percentages, refund timelines
- [ ] Social media URLs in `SOCIAL`, or left PENDING so they are omitted

## Stage 2 — Media

- [ ] Every `<Figure>` has a real photograph. `npm run build` reports how many remain.
- [ ] Hero poster image is under 200 KB, in AVIF or WebP
- [ ] Hero video under 4 MB, encoded with `-movflags +faststart`, no audio track
- [ ] Logo replaced with the real SVG
- [ ] A purpose-built 1200×630 social share image at `public/images/og-default.jpg`
- [ ] Favicon replaced

## Stage 3 — Connections

- [ ] Zoho CRM web-to-lead tokens set in `FORMS` (`actionUrl`, `xnQsjsdp`, `xmIwtLD`), and a test enquiry appears as a Lead in Zoho CRM
- [ ] Test the form for EVERY occasion option
- [x] GA4 measurement ID set in `ANALYTICS.ga4Id` (G-W1KSFJF84Z)
- [ ] Microsoft Clarity ID set (optional but recommended)
- [ ] WhatsApp number confirmed, on a WhatsApp **Business** account
- [ ] Every WhatsApp link tested on a real phone — each must open with the correct pre-filled message

## Stage 4 — Build gate

- [ ] `npm run build -- --strict` passes with zero blockers AND zero warnings
- [ ] Every page renders completely with JavaScript disabled in the browser
- [ ] Lighthouse on mobile: Performance ≥ 95, Accessibility 100, Best Practices ≥ 95, SEO 100
- [ ] Tested on a real iPhone and a real Android phone, not just a desktop browser
- [ ] Tested on a genuinely slow connection

## Stage 5 — Deploy (before touching the domain) — ✅ DONE

Already set up and working:

1. ✅ Code lives in the private GitHub repo `saravana-gif/goldcoins-website`.
2. ✅ Netlify builds it automatically on every `git push` (Node 22, `npm run build`, publish `dist`).
3. ✅ Preview address: **https://guileless-selkie-dd8034.netlify.app** — share this for review; it updates itself on every push.

- [ ] Preview URL reviewed and approved by management
- [ ] Reviewed by at least three people who are not involved in building it

## Stage 6 — The switch

**Do this on a weekday morning, not a Friday evening.**

What we already know (verified from the DNS and domain panels):

- DNS for `goldcoinsresort.in` is already on **Cloudflare** (adam / reza name servers),
  so the switch is a couple of record edits — no name-server migration needed.
- Email runs on **Google Workspace** (Gmail MX records), completely separate from the
  website hosting. Changing the website records **cannot** break email. Do not touch
  the MX, SPF or DKIM records.
- The current site is hosted on **Elementor Cloud** (paid until 31/07/2027). Domain
  registration also runs until 31/07/2027 — renew well before that date.
- We do **not** control `goldcoinsresort.com`, so there is no `.com` redirect to set up.

Steps:

1. Before anything: crawl the old site (Screaming Frog, free up to 500 URLs) and
   export every URL. Keep that list.
2. Verify every line of `public/_redirects` resolves in ONE hop to a 200.
3. In Netlify: add `goldcoinsresort.in` as the custom domain of the site.
4. In Cloudflare DNS: point the apex (`goldcoinsresort.in`) and `www` at Netlify
   exactly as Netlify's domain screen instructs. Leave every MX/TXT record alone.
5. In Google Search Console:
   - Verify the property (a Cloudflare DNS TXT record is easiest)
   - Submit `https://goldcoinsresort.in/sitemap-index.xml`
6. **Do not delete the old Elementor site yet.** It stays paid-for until 31/07/2027
   anyway; keep it unpublished or password-protected for at least 30 days as a fallback.

- [ ] Old site crawled and URL list saved
- [ ] MX / SPF / DKIM records left untouched (email safe)
- [ ] Domain pointed at Netlify
- [ ] Sitemap submitted
- [ ] All old URLs spot-checked in a browser

## Stage 7 — First two weeks

- [ ] Check Search Console coverage and 404 reports **daily**
- [ ] Watch Clarity session recordings of the first 50 visitors
- [ ] Confirm enquiries are arriving and being answered within the promised 2 hours
- [ ] Re-run Lighthouse on the live site weekly
- [ ] After 30 days with no problems: take the old Elementor site down

---

## The things the website cannot fix — do these in parallel

1. **Thrillophilia ₹499 listing** — management says the company has closed and the
   listing is out of our control. Periodically check whether the page still ranks;
   if it does, use the platform's takedown/report route.
2. **FSSAI licence expired 06-06-2026.** Renew it before printing the number
   anywhere on the site or the menus — the site deliberately omits it until then.
3. **Google Business Profile** — category, hours, 15–20 new photos a month.
4. **Reviews** — target 10–15 new Google reviews a month. TripAdvisor sits at
   2.9 from only 18 reviews, which is fixable by volume alone.
5. **One brand name everywhere** — "Gold Coins Club & Resort". Five variants
   are currently in circulation.
6. **Merge the duplicate Justdial listings.**
7. **Fix what the reviews complain about** — pool cleanliness, room condition,
   security. A better website pointed at an unfixed problem just produces more
   one-star reviews, faster.
