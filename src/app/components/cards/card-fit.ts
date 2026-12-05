/** Smallest text scale the auto-fit will use: 22px rules text never drops below about 17.6px. */
export const MIN_TEXT_FIT = 0.8;

const FIT_PROPERTY = '--kt-fit';
const STEPS = 6;

/** True when the card's content runs past its fixed height. */
export function overflows(card: HTMLElement): boolean {
  return card.scrollHeight > card.clientHeight + 1;
}

/**
 * Shrinks the card's body text (through the --kt-fit custom property) until the content fits,
 * never going below `min`. Returns the scale that was applied: 1 when the card already fits,
 * `min` when even the smallest size still overflows.
 */
export function fitCardText(card: HTMLElement, min = MIN_TEXT_FIT): number {
  const apply = (fit: number) => card.style.setProperty(FIT_PROPERTY, String(fit));

  apply(1);
  if (!overflows(card)) {
    return 1;
  }
  apply(min);
  if (overflows(card)) {
    return min;
  }

  // Binary search for the largest scale that still fits.
  let lo = min;
  let hi = 1;
  for (let i = 0; i < STEPS; i++) {
    const mid = (lo + hi) / 2;
    apply(mid);
    if (overflows(card)) {
      hi = mid;
    } else {
      lo = mid;
    }
  }
  const fit = Math.floor(lo * 100) / 100;
  apply(fit);
  return fit;
}

/** Removes any scale set by fitCardText. */
export function resetCardText(card: HTMLElement): void {
  card.style.removeProperty(FIT_PROPERTY);
}
