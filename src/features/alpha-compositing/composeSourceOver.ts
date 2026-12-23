import { blend, converter, formatHex } from 'culori';

import { type HexColor, parseHexColorOrThrow } from '../../hex.js';

const toRgb = converter('rgb');

/***
  Compose an opaque source color with an alpha value over an opaque backdrop using normal
  source-over compositing in RGB, and return the opaque result as a lowercase hex color.
  Alpha must be a finite number from 0 through 1.
*/
export function composeSourceOver(source: HexColor, alpha: number, backdrop: HexColor): HexColor {
  assertAlpha(alpha);
  const sourceRgb = toRgb(parseHexColorOrThrow(source));
  const backdropRgb = toRgb(parseHexColorOrThrow(backdrop));
  if (!sourceRgb || !backdropRgb) {
    throw new Error('[color-theory] Failed to convert hex colors to RGB.');
  }

  const composed = blend([backdropRgb, { ...sourceRgb, alpha }], 'normal', 'rgb');
  return parseHexColorOrThrow(formatHex(composed));
}

/***
  Validate an alpha value without clamping it.
*/
function assertAlpha(alpha: number): void {
  if (!Number.isFinite(alpha) || alpha < 0 || alpha > 1) {
    throw new Error(`[color-theory] Alpha must be a finite number from 0 through 1: ${alpha}.`);
  }
}
