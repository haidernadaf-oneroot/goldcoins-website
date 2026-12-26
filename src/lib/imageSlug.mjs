/**
 * Deterministic SEO filename generation.
 *
 * The alt text written on every image slot IS the photography brief, and it is
 * also what produces the file name. That guarantees every photograph on this
 * website ships with a descriptive, keyword-bearing file name instead of
 * IMG_4471.JPG — which is what search engines and screen readers both need.
 *
 * Used by BOTH the <Figure> component and the media scripts, so the name the
 * brief tells you to use is exactly the name the site will look for.
 */

const STOPWORDS = new Set([
  'a','an','the','and','or','of','in','on','at','to','for','with','from','by',
  'is','are','was','were','be','been','being','it','its','this','that','these',
  'those','as','into','over','under','while','during','their','there','here',
  'up','down','out','off','than','then','so','such','via','per','about','ready',
  'shot','photo','photograph','image','picture','view','showing','shows','seen',
  'some','any','all','both','each','more','most','other','very','just','also',
]);

/** "Guests in the swimming pool during a rain dance session"
 *   → "guests-swimming-pool-rain-dance-session" */
export function altToSlug(alt, maxWords = 8, maxLen = 70) {
  const words = String(alt)
    .toLowerCase()
    .normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/[\s-]+/)
    .filter(Boolean)
    .filter((w) => !STOPWORDS.has(w));

  let slug = words.slice(0, maxWords).join('-');
  if (slug.length > maxLen) slug = slug.slice(0, maxLen).replace(/-[^-]*$/, '');
  return slug || 'gold-coins-resort';
}

/** '/stay/sky-room/' → 'stay-sky-room' · '/' → 'resort' */
export function pathToCategory(pathname) {
  const parts = String(pathname).split('/').filter(Boolean);
  if (!parts.length) return 'resort';
  return parts.join('-').replace(/[^a-z0-9-]/gi, '').toLowerCase();
}

/** The full public path the site will look for, without extension. */
export function imageBase(category, slug) {
  return `/images/${category}/${slug}`;
}

/** Responsive widths generated for every photograph. */
export const WIDTHS = [480, 768, 1200, 1800];
export const HERO_WIDTHS = [768, 1280, 1920, 2560];
