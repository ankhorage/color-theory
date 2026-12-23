import { describe, expect, it } from 'bun:test';

import {
  composeSourceOver,
  getContrastRatio,
  parseHexColorOrThrow,
  selectReadableForeground,
} from '../../index.js';

const BLACK = parseHexColorOrThrow('#000000');
const WHITE = parseHexColorOrThrow('#FFFFFF');
const RED = parseHexColorOrThrow('#FF0000');
const BLUE = parseHexColorOrThrow('#0000FF');

describe('source-over alpha composition', () => {
  it('returns the canonical backdrop at alpha 0 and the canonical source at alpha 1', () => {
    const source = parseHexColorOrThrow('#1A2B3C');
    const backdrop = parseHexColorOrThrow('#D4E5F6');

    expect(composeSourceOver(source, 0, backdrop)).toBe(parseHexColorOrThrow('#d4e5f6'));
    expect(composeSourceOver(source, 1, backdrop)).toBe(parseHexColorOrThrow('#1a2b3c'));
  });

  it('composes intermediate alpha values in RGB', () => {
    expect(composeSourceOver(BLACK, 0.5, WHITE)).toBe(parseHexColorOrThrow('#808080'));
    expect(composeSourceOver(RED, 0.25, BLUE)).toBe(parseHexColorOrThrow('#4000bf'));
  });

  it('depends on the supplied backdrop', () => {
    expect(composeSourceOver(RED, 0.5, WHITE)).toBe(parseHexColorOrThrow('#ff8080'));
    expect(composeSourceOver(RED, 0.5, BLACK)).toBe(parseHexColorOrThrow('#800000'));
  });

  it('composes sequentially using each result as the next backdrop', () => {
    const first = composeSourceOver(RED, 0.5, WHITE);

    expect(composeSourceOver(BLUE, 0.5, first)).toBe(parseHexColorOrThrow('#8040c0'));
  });

  it('rejects invalid alpha values instead of clamping them', () => {
    for (const alpha of [-0.01, 1.01, Number.NaN, Number.POSITIVE_INFINITY, -Infinity]) {
      expect(() => composeSourceOver(BLACK, alpha, WHITE)).toThrow('from 0 through 1');
    }
  });

  it('returns colors accepted by the existing contrast measurement', () => {
    const composed = composeSourceOver(BLACK, 0.5, WHITE);

    expect(getContrastRatio(composed, WHITE)).toBeCloseTo(3.95, 2);
    expect(selectReadableForeground(WHITE, [composed], 3, 'first').selected?.foreground).toBe(
      composed,
    );
  });
});
