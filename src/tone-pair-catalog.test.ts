import { describe, expect, it } from 'bun:test';

import type { AccentToneFamily, TonePairClassification } from './index.js';
import {
  ACCENT_TONE_FAMILIES,
  ACCENT_TONE_TARGETS,
  FOUNDATION_TONE_FAMILIES,
  FOUNDATION_TONE_TARGETS,
  resolveTonePair,
  TONE_PAIR_CATALOG,
} from './index.js';

const EXPECTED_ACCENT_TARGETS = {
  jewel: { lightness: 0.53, chroma: 0.18 },
  pastel: { lightness: 0.885, chroma: 0.07 },
  earthy: { lightness: 0.6, chroma: 0.085 },
  muted: { lightness: 0.625, chroma: 0.055 },
  vivid: { lightness: 0.675, chroma: 0.23 },
  bright: { lightness: 0.8, chroma: 0.19 },
  fluorescent: { lightness: 0.81, chroma: 0.3 },
  neon: { lightness: 0.78, chroma: 0.3 },
  ice: { lightness: 0.94, chroma: 0.03 },
  metallic: { lightness: 0.53, chroma: 0.12 },
} as const;

const EXPECTED_FOUNDATION_TARGETS = {
  pastel: { lightness: 0.885, chroma: 0.07 },
  ice: { lightness: 0.94, chroma: 0.03 },
  'neutral-light': { lightness: 0.955, chroma: 0.012 },
  'muted-light': { lightness: 0.88, chroma: 0.038 },
  'earthy-light': { lightness: 0.86, chroma: 0.055 },
  'neutral-dark': { lightness: 0.14, chroma: 0.012 },
  'jewel-dark': { lightness: 0.24, chroma: 0.13 },
} as const;

const EXPECTED_CLASSIFICATIONS = {
  jewel: [
    'recommended',
    'recommended',
    'recommended',
    'recommended',
    'conditional',
    'recommended',
    'conditional',
  ],
  pastel: [
    'conditional',
    'conditional',
    'conditional',
    'conditional',
    'conditional',
    'recommended',
    'recommended',
  ],
  earthy: [
    'recommended',
    'recommended',
    'recommended',
    'recommended',
    'conditional',
    'recommended',
    'conditional',
  ],
  muted: [
    'recommended',
    'recommended',
    'recommended',
    'conditional',
    'conditional',
    'recommended',
    'conditional',
  ],
  vivid: [
    'recommended',
    'recommended',
    'recommended',
    'recommended',
    'conditional',
    'recommended',
    'recommended',
  ],
  bright: [
    'recommended',
    'recommended',
    'recommended',
    'recommended',
    'conditional',
    'recommended',
    'recommended',
  ],
  fluorescent: [
    'conditional',
    'conditional',
    'conditional',
    'conditional',
    'unsafe',
    'recommended',
    'recommended',
  ],
  neon: ['unsafe', 'unsafe', 'conditional', 'conditional', 'unsafe', 'recommended', 'recommended'],
  ice: [
    'conditional',
    'conditional',
    'conditional',
    'conditional',
    'conditional',
    'recommended',
    'recommended',
  ],
  metallic: [
    'conditional',
    'recommended',
    'recommended',
    'conditional',
    'conditional',
    'recommended',
    'recommended',
  ],
} as const satisfies Readonly<Record<AccentToneFamily, readonly TonePairClassification[]>>;

const EXPECTED_CONSTRAINTS: Readonly<Record<TonePairClassification, readonly string[]>> = {
  recommended: ['Measure every functional foreground and adjacent-surface contrast.'],
  conditional: [
    'Constrain accent area and use measured neutral on-colors or border support.',
    'Do not use color as the only state or information cue.',
  ],
  unsafe: [
    'Restrict this pair to decorative micro-use unless measured correction changes its classification.',
    'Do not use this pair for interactive or informational roles.',
  ],
};

/*** Read a known catalogue value without dynamic property access. */
function readRecordValue<Key extends PropertyKey, Value>(
  record: Readonly<Record<Key, Value>>,
  key: Key,
): Value {
  return Reflect.get(record, key);
}

/*** Assert the original catalogue definition for one accent-foundation pair. */
function expectTonePairDefinition(
  accent: AccentToneFamily,
  foundation: (typeof FOUNDATION_TONE_FAMILIES)[number],
  foundationIndex: number,
  pairIndex: number,
): void {
  const classifications = readRecordValue(EXPECTED_CLASSIFICATIONS, accent);
  const classification = classifications.at(foundationIndex);
  if (!classification) throw new Error(`Missing expected classification for ${accent}.`);
  const pair = TONE_PAIR_CATALOG.at(pairIndex);
  expect(pair).toEqual({
    id: `${accent}-on-${foundation}`,
    accent,
    foundation,
    modes: [foundation.endsWith('-dark') ? 'dark' : 'light'],
    classification,
    accentTarget: readRecordValue(EXPECTED_ACCENT_TARGETS, accent),
    foundationTarget: readRecordValue(EXPECTED_FOUNDATION_TARGETS, foundation),
    constraints: [
      ...readRecordValue(EXPECTED_CONSTRAINTS, classification),
      ...(accent === 'neon' ? ['Glow is decorative and must not carry state or focus.'] : []),
      ...(accent === 'metallic'
        ? ['The material finish is decorative and requires this accessible flat fallback.']
        : []),
    ],
    ...(accent === 'neon'
      ? { decorativeFinish: 'glow', flatFallbackTarget: EXPECTED_ACCENT_TARGETS.neon }
      : {}),
    ...(accent === 'metallic'
      ? { decorativeFinish: 'material', flatFallbackTarget: EXPECTED_ACCENT_TARGETS.metallic }
      : {}),
  });
}

describe('tone pair catalogue', () => {
  it('preserves the complete Templates family and OKLCH target catalogue', () => {
    expect(ACCENT_TONE_FAMILIES).toEqual([
      'jewel',
      'pastel',
      'earthy',
      'muted',
      'vivid',
      'bright',
      'fluorescent',
      'neon',
      'ice',
      'metallic',
    ]);
    expect(FOUNDATION_TONE_FAMILIES).toEqual([
      'pastel',
      'ice',
      'neutral-light',
      'muted-light',
      'earthy-light',
      'neutral-dark',
      'jewel-dark',
    ]);
    expect(ACCENT_TONE_TARGETS).toEqual(EXPECTED_ACCENT_TARGETS);
    expect(FOUNDATION_TONE_TARGETS).toEqual(EXPECTED_FOUNDATION_TARGETS);
  });

  it('preserves all 70 pair definitions, classifications, compatibility, constraints, and finishes', () => {
    expect(TONE_PAIR_CATALOG).toHaveLength(70);

    for (const [accentIndex, accent] of ACCENT_TONE_FAMILIES.entries()) {
      for (const [foundationIndex, foundation] of FOUNDATION_TONE_FAMILIES.entries()) {
        expectTonePairDefinition(
          accent,
          foundation,
          foundationIndex,
          accentIndex * FOUNDATION_TONE_FAMILIES.length + foundationIndex,
        );
      }
    }
  });

  it('resolves only canonical identifiers through the public API', () => {
    const pair = resolveTonePair('neon-on-neutral-dark');

    expect(pair).toBe(TONE_PAIR_CATALOG.find(({ id }) => id === 'neon-on-neutral-dark'));
    expect(resolveTonePair('pastel-on-neutral-dark')).toBeDefined();
    expect(resolveTonePair('neutral-on-pastel')).toBeUndefined();
  });
});
