/**
 * Photo availability helper for pages that lay out grids of photographs.
 *
 * A page can filter its shot list to only the photographs that actually exist,
 * so the layout never shows a hole where a photograph has not been supplied
 * yet. The full wish list stays in the page source — when a new file lands in
 * /public/images/ and `npm run media` regenerates the index, the shot
 * reappears automatically on the next build.
 */
import { altToSlug } from './imageSlug.mjs';
import { AVAILABLE } from '../data/imageIndex';

export function hasPhoto(category: string, alt: string, name?: string): boolean {
  const slug = name ?? altToSlug(alt);
  return (AVAILABLE[`${category}/${slug}`] ?? []).length > 0;
}
