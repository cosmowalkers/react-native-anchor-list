import type { SectionLayout } from './types';

/**
 * Find the index of the currently visible section based on scroll position.
 *
 * Strategy: find the last section whose y offset is <= scrollY.
 * This means the section whose header has just passed the anchor line
 * is considered "active".
 */
export function findActiveSection(
  scrollY: number,
  layouts: SectionLayout[]
): number {
  if (layouts.length === 0) return 0;

  let activeIndex = 0;
  for (let i = 0; i < layouts.length; i++) {
    const layout = layouts[i];
    if (layout && layout.y <= scrollY) {
      activeIndex = i;
    } else {
      break;
    }
  }
  return activeIndex;
}
