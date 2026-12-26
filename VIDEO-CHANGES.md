# Website video integration — what changed

## Hero sections — 6 pages now open with motion
The Hero component already supported video; it had never been given files. Each page
below now loads a **poster image first** (that's what Google measures for speed), then
quietly fades a silent, looping clip in behind the headline.

| Page | Clip | Size |
|---|---|---|
| **Home** | Drone glide over the main lawn revealing the pool and clubhouse | 2.2 MB |
| Day Outing | Pool and clubhouse from the air, guests in the water | 1.9 MB |
| Stay | Cottages under the tree canopy from above | 2.4 MB |
| Corporate Team Outing | Campus overview — sports grounds, pool, lawns | 2.3 MB |
| Weddings | Pillared walkway opening onto the lawn | 3.2 MB |
| Dine | Water court dining corridor along the koi channel | 1.9 MB |

**The home hero was chosen deliberately.** Of the three candidate pool aerials it is the
only one with **no neighbouring apartment towers in frame** — trees fill the whole
horizon. It also has the greenest lawn, guests visible in the pool, and blue sky.

## Gallery — new "On film" section
Four short films: the property from directly above, the reception hall, the water court,
and the climbing wall. These use a click-to-play component (`VideoFigure.astro`) —
**nothing downloads until a visitor presses play**, so the page costs no more to load
than a page of photographs. Verified: 0 bytes of video requested on page load.

## Seven pages were showing a "Hero photo needed" note to visitors
404, Terms, Privacy, Cancellation policy, Pre-wedding photoshoot, Birthday party venue
and every blog post had no hero image, so the placeholder panel — including the words
"Hero photo needed" — was rendering live. All seven now carry a real 21 MP drone still.
There are now **zero** placeholder notes anywhere in the built site.

## Performance guards (all verified in a real browser)
- Hero video does **not** download on mobile (≤767 px) — poster only. Confirmed: 0 MP4 requests.
- Skipped on `save-data` and slow connections, and under `prefers-reduced-motion`.
- Loads only when scrolled near, then cross-fades in over the poster.
- Every clip is silent with no audio track at all, `playsinline`, `faststart` for instant start.
- Total added weight: 21 MB of video across the whole site, none of it on the critical path.

## Files added
- `public/videos/` — 10 clips (6 hero loops, 4 films)
- `public/images/heroes/` — 15 new images (6 video posters + 9 aerial stills)
- `public/images/film/` — 4 film posters
- `src/components/VideoFigure.astro` — new click-to-play component

## Still missing from the library
No room interiors, no food, no event in progress, nothing at golden hour. The Stay hero
currently uses an aerial of the cottage roofs because **there is no footage of the inside
of any room** — that is the single biggest gap for a resort website.
