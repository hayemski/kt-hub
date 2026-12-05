import { fitCardText, MIN_TEXT_FIT, resetCardText } from './card-fit';

/** A fake card whose content height scales with --kt-fit, since jsdom has no layout. */
function fakeCard(contentAtFull: number, height = 880): HTMLElement {
  const el = document.createElement('article');
  Object.defineProperty(el, 'clientHeight', { get: () => height });
  Object.defineProperty(el, 'scrollHeight', {
    get: () => {
      const fit = Number(el.style.getPropertyValue('--kt-fit') || 1);
      return Math.max(height, Math.round(contentAtFull * fit));
    },
  });
  return el;
}

describe('fitCardText', () => {
  it('leaves a card that fits at full size', () => {
    const card = fakeCard(800);
    expect(fitCardText(card)).toBe(1);
    expect(card.style.getPropertyValue('--kt-fit')).toBe('1');
  });

  it('finds the largest scale that fits', () => {
    const card = fakeCard(1000);
    const fit = fitCardText(card);
    expect(fit).toBeLessThan(1);
    expect(fit).toBeGreaterThan(0.85);
    expect(1000 * fit).toBeLessThanOrEqual(881);
  });

  it('stops at the minimum when nothing fits', () => {
    const card = fakeCard(2000);
    expect(fitCardText(card)).toBe(MIN_TEXT_FIT);
  });

  it('can be reset', () => {
    const card = fakeCard(1000);
    fitCardText(card);
    resetCardText(card);
    expect(card.style.getPropertyValue('--kt-fit')).toBe('');
  });
});
