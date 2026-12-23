# Public API

## ACCENT_TONE_FAMILIES

Kind: `value`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:1:14`

## ACCENT_TONE_TARGETS

Kind: `value`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:48:14`

## AccentToneFamily

Kind: `unknown`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:24:1`

## assertHexColor

Kind: `function`
Module: `src/hex.ts`
Source: `src/hex.ts:34:1`

Assert that a string is a valid six-digit hex color.

### Signatures

- `(value: string)`
  - value: `string`
  - returns: `void`

## COLOR_HARMONIES

Kind: `value`
Module: `src/harmony.ts`
Source: `src/harmony.ts:77:14`

## COLOR_HARMONY_CATALOG

Kind: `value`
Module: `src/harmony.ts`
Source: `src/harmony.ts:15:14`

## COLOR_SWATCH_BASE_LIGHTNESS

Kind: `value`
Module: `src/swatches.ts`
Source: `src/swatches.ts:8:14`

## COLOR_SWATCH_BASE_STEP

Kind: `value`
Module: `src/swatches.ts`
Source: `src/swatches.ts:7:14`

## COLOR_SWATCH_STEPS

Kind: `value`
Module: `src/swatches.ts`
Source: `src/swatches.ts:4:14`

## ColorContrastContext

Kind: `type`
Module: `src/selection.ts`
Source: `src/selection.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| against | property | `HexColor` | yes |  |
| id | property | `string` | yes |  |
| minimumContrast | property | `number` | yes |  |

## ColorContrastMeasurement

Kind: `type`
Module: `src/selection.ts`
Source: `src/selection.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| against | property | `HexColor` | yes |  |
| contrast | property | `number` | yes |  |
| id | property | `string` | yes |  |
| minimumContrast | property | `number` | yes |  |
| passes | property | `boolean` | yes |  |

## ColorHarmony

Kind: `unknown`
Module: `src/harmony.ts`
Source: `src/harmony.ts:75:1`

## ColorHarmonyDefinition

Kind: `unknown`
Module: `src/harmony.ts`
Source: `src/harmony.ts:74:1`

## ColorSelectionTarget

Kind: `type`
Module: `src/selection.ts`
Source: `src/selection.ts:9:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| chroma | property | `number` | yes |  |
| hueDegrees | property | `number \| undefined` | no |  |
| lightness | property | `number` | yes |  |

## ColorSwatch

Kind: `unknown`
Module: `src/swatches.ts`
Source: `src/swatches.ts:10:1`

## ColorSwatchCandidateRejectionReason

Kind: `unknown`
Module: `src/selection.ts`
Source: `src/selection.ts:26:1`

## ColorSwatchDiagnostics

Kind: `type`
Module: `src/swatches.ts`
Source: `src/swatches.ts:22:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| isUsable | property | `boolean` | yes |  |
| lightnessRange | property | `{ min: number; max: number; }` | yes |  |
| maxAdjacentDelta | property | `number` | yes |  |
| minAdjacentDelta | property | `number` | yes |  |
| warnings | property | `readonly ColorSwatchWarning[]` | yes |  |

## ColorSwatchSelectionCandidate

Kind: `type`
Module: `src/selection.ts`
Source: `src/selection.ts:28:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contrasts | property | `readonly ColorContrastMeasurement[]` | yes |  |
| hex | property | `HexColor` | yes |  |
| rejectionReasons | property | `readonly ColorSwatchCandidateRejectionReason[]` | yes |  |
| selected | property | `boolean` | yes |  |
| step | property | `50 \| 100 \| 200 \| 300 \| 400 \| 500 \| 600 \| 700 \| 800 \| 900 \| 950` | yes |  |
| targetDistance | property | `number` | yes |  |

## ColorSwatchSelectionResult

Kind: `type`
Module: `src/selection.ts`
Source: `src/selection.ts:37:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| candidates | property | `readonly ColorSwatchSelectionCandidate[]` | yes |  |
| rejectedCandidates | property | `readonly ColorSwatchSelectionCandidate[]` | yes |  |
| selected | property | `ColorSwatchSelectionCandidate \| null` | yes |  |
| target | property | `ColorSelectionTarget` | yes |  |
| tieBreak | property | `{ policy: ColorSwatchTiePolicy; applied: boolean; candidateSteps: readonly ColorSwatchStep[]; }` | yes |  |

## ColorSwatchStep

Kind: `unknown`
Module: `src/swatches.ts`
Source: `src/swatches.ts:5:1`

## ColorSwatchTiePolicy

Kind: `unknown`
Module: `src/selection.ts`
Source: `src/selection.ts:7:1`

## ColorSwatchWarning

Kind: `type`
Module: `src/swatches.ts`
Source: `src/swatches.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `ColorSwatchWarningCode` | yes |  |
| deltaEFromBase | property | `number \| undefined` | no |  |
| message | property | `string` | yes |  |
| step | property | `50 \| 100 \| 200 \| 300 \| 400 \| 500 \| 600 \| 700 \| 800 \| 900 \| 950 \| undefined` | no |  |

## ColorSwatchWarningCode

Kind: `unknown`
Module: `src/swatches.ts`
Source: `src/swatches.ts:12:1`

## composeSourceOver

Kind: `function`
Module: `src/features/alpha-compositing/composeSourceOver.ts`
Source: `src/features/alpha-compositing/composeSourceOver.ts:12:1`

Compose an opaque source color with an alpha value over an opaque backdrop using normal
  source-over compositing in RGB, and return the opaque result as a lowercase hex color.
  Alpha must be a finite number from 0 through 1.

### Signatures

- `(source: HexColor, alpha: number, backdrop: HexColor) => HexColor`
  - alpha: `number`
  - backdrop: `HexColor`
  - source: `HexColor`
  - returns: `HexColor`

## createDefaultSemanticStatusSwatches

Kind: `function`
Module: `src/semantic-status.ts`
Source: `src/semantic-status.ts:75:1`

Generate the canonical default semantic status swatches.

### Signatures

- `() => SemanticStatusSwatches<"danger" | "info" | "success" | "warning">`
  - returns: `SemanticStatusSwatches<"danger" | "info" | "success" | "warning">`

## createSemanticStatusSwatches

Kind: `function`
Module: `src/semantic-status.ts`
Source: `src/semantic-status.ts:59:1`

Generate semantic status swatches from a role-to-seed record.

### Signatures

- `(seeds: Record<Role, SemanticStatusSeedInput>) => SemanticStatusSwatches<Role>`
  - seeds: `Record<Role, SemanticStatusSeedInput>`
  - returns: `SemanticStatusSwatches<Role>`

## DARK_SEMANTIC_COLOR_REFERENCES

Kind: `value`
Module: `src/semantics.ts`
Source: `src/semantics.ts:46:14`

## DEFAULT_SEMANTIC_STATUS_COLOR_SEEDS

Kind: `value`
Module: `src/semantic-status.ts`
Source: `src/semantic-status.ts:6:14`

## DefaultSemanticStatusRole

Kind: `unknown`
Module: `src/semantic-status.ts`
Source: `src/semantic-status.ts:13:1`

## ForegroundSelectionCandidate

Kind: `type`
Module: `src/contrast.ts`
Source: `src/contrast.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contrast | property | `number` | yes |  |
| foreground | property | `HexColor` | yes |  |
| passesMinimum | property | `boolean` | yes |  |
| rejectionReason | property | `"minimum-contrast" \| "weaker-contrast" \| "tie-break" \| undefined` | no |  |
| selected | property | `boolean` | yes |  |

## ForegroundSelectionResult

Kind: `type`
Module: `src/contrast.ts`
Source: `src/contrast.ts:20:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| candidates | property | `readonly ForegroundSelectionCandidate[]` | yes |  |
| minimumContrast | property | `number` | yes |  |
| selected | property | `ForegroundSelectionCandidate \| null` | yes |  |
| tieBreak | property | `{ policy: ForegroundTiePolicy; applied: boolean; }` | yes |  |

## ForegroundTiePolicy

Kind: `unknown`
Module: `src/contrast.ts`
Source: `src/contrast.ts:10:1`

## FOUNDATION_TONE_FAMILIES

Kind: `value`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:14:14`

## FOUNDATION_TONE_TARGETS

Kind: `value`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:61:14`

## FoundationToneFamily

Kind: `unknown`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:25:1`

## generateColorSwatch

Kind: `function`
Module: `src/swatches.ts`
Source: `src/swatches.ts:210:1`

Generate a full color swatch and diagnostics from a base color.

### Signatures

- `(baseColor: HexColor) => { swatch: ColorSwatch; diagnostics: ColorSwatchDiagnostics; }`
  - baseColor: `HexColor`
  - returns: `{ swatch: ColorSwatch; diagnostics: ColorSwatchDiagnostics; }`

## GeneratedColorRole

Kind: `unknown`
Module: `src/harmony.ts`
Source: `src/harmony.ts:4:1`

## GeneratedHarmonyRoleColor

Kind: `type`
Module: `src/harmony.ts`
Source: `src/harmony.ts:94:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| hex | property | `HexColor` | yes |  |
| hueDegrees | property | `number` | yes |  |
| role | property | `GeneratedColorRole` | yes |  |
| source | property | `"selected" \| "generated"` | yes |  |

## GeneratedHarmonyRoleColors

Kind: `type`
Module: `src/harmony.ts`
Source: `src/harmony.ts:101:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| colors | property | `readonly GeneratedHarmonyRoleColor[]` | yes |  |
| diagnostics | property | `HarmonyGenerationDiagnostics` | yes |  |
| harmony | property | `"monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square"` | yes |  |
| primary | property | `GeneratedHarmonyRoleColor` | yes |  |
| quaternary | property | `GeneratedHarmonyRoleColor \| undefined` | no |  |
| secondary | property | `GeneratedHarmonyRoleColor \| undefined` | no |  |
| tertiary | property | `GeneratedHarmonyRoleColor \| undefined` | no |  |

## GeneratedNeutralMetadata

Kind: `type`
Module: `src/neutral.ts`
Source: `src/neutral.ts:21:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| diagnostics | property | `ColorSwatchDiagnostics` | yes |  |
| neutralKeyColor | property | `HexColor` | yes |  |

## GeneratedThemeModeColors

Kind: `type`
Module: `src/theme-colors.ts`
Source: `src/theme-colors.ts:25:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| harmonyRoleColors | property | `GeneratedHarmonyRoleColors` | yes |  |
| neutral | property | `GeneratedNeutralMetadata` | yes |  |
| swatches | property | `GeneratedThemeSwatches` | yes |  |

## GeneratedThemeSwatches

Kind: `type`
Module: `src/theme-colors.ts`
Source: `src/theme-colors.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| neutral | property | `ColorSwatch` | yes |  |
| primary | property | `ColorSwatch` | yes |  |
| quaternary | property | `ColorSwatch \| undefined` | no |  |
| secondary | property | `ColorSwatch \| undefined` | no |  |
| tertiary | property | `ColorSwatch \| undefined` | no |  |

## generateHarmonyRoleColors

Kind: `function`
Module: `src/harmony.ts`
Source: `src/harmony.ts:149:1`

Generate role-based harmony colors from a primary color and harmony strategy.

### Signatures

- `(primaryColor: HexColor, harmony: "monochromatic" | "analogous" | "complementary" | "splitComplementary" | "triadic" | "tetradic" | "square") => GeneratedHarmonyRoleColors`
  - harmony: `"monochromatic" | "analogous" | "complementary" | "splitComplementary" | "triadic" | "tetradic" | "square"`
  - primaryColor: `HexColor`
  - returns: `GeneratedHarmonyRoleColors`

## generateNeutralSwatch

Kind: `function`
Module: `src/neutral.ts`
Source: `src/neutral.ts:51:1`

Generate a softly tinted neutral swatch from generated harmony role colors.

### Signatures

- `(roleColors: GeneratedHarmonyRoleColors) => NeutralSwatchResult`
  - roleColors: `GeneratedHarmonyRoleColors`
  - returns: `NeutralSwatchResult`

## generateThemeColors

Kind: `function`
Module: `src/theme-colors.ts`
Source: `src/theme-colors.ts:78:1`

Generate light and dark theme color outputs from theme color input.

### Signatures

- `(theme: ThemeColorInput) => { light: GeneratedThemeModeColors; dark: GeneratedThemeModeColors; }`
  - theme: `ThemeColorInput`
  - returns: `{ light: GeneratedThemeModeColors; dark: GeneratedThemeModeColors; }`

## generateThemeModeColors

Kind: `function`
Module: `src/theme-colors.ts`
Source: `src/theme-colors.ts:41:1`

Generate harmony role colors, swatches, and neutral metadata for a theme mode.

### Signatures

- `(mode: ThemeModeColorInput) => GeneratedThemeModeColors`
  - mode: `ThemeModeColorInput`
  - returns: `GeneratedThemeModeColors`

## getContrastRatio

Kind: `function`
Module: `src/contrast.ts`
Source: `src/contrast.ts:36:1`

Measure the WCAG contrast ratio between two validated hex colors.

### Signatures

- `(colorA: HexColor, colorB: HexColor) => number`
  - colorA: `HexColor`
  - colorB: `HexColor`
  - returns: `number`

## getReadableForeground

Kind: `function`
Module: `src/contrast.ts`
Source: `src/contrast.ts:99:1`

Return the readable black or white foreground color with the stronger contrast against a background color.

### Signatures

- `(background: HexColor) => ReadableForegroundResult`
  - background: `HexColor`
  - returns: `ReadableForegroundResult`

## getThemeModePrimaryHex

Kind: `function`
Module: `src/theme-colors.ts`
Source: `src/theme-colors.ts:34:1`

Parse the primary color configured for a theme mode.

### Signatures

- `(mode: ThemeModeColorInput) => HexColor`
  - mode: `ThemeModeColorInput`
  - returns: `HexColor`

## HarmonyGenerationDiagnostics

Kind: `type`
Module: `src/harmony.ts`
Source: `src/harmony.ts:88:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| isHueReliable | property | `boolean` | yes |  |
| primaryChroma | property | `number` | yes |  |
| warnings | property | `readonly HarmonyGenerationWarning[]` | yes |  |

## HarmonyGenerationWarning

Kind: `type`
Module: `src/harmony.ts`
Source: `src/harmony.ts:83:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| code | property | `HarmonyGenerationWarningCode` | yes |  |
| message | property | `string` | yes |  |

## HarmonyGenerationWarningCode

Kind: `unknown`
Module: `src/harmony.ts`
Source: `src/harmony.ts:81:1`

## HexColor

Kind: `unknown`
Module: `src/hex.ts`
Source: `src/hex.ts:1:1`

## isHexColor

Kind: `function`
Module: `src/hex.ts`
Source: `src/hex.ts:8:1`

Check whether a string is a valid six-digit hex color.

### Signatures

- `(value: string) => boolean`
  - value: `string`
  - returns: `boolean`

## LIGHT_SEMANTIC_COLOR_REFERENCES

Kind: `value`
Module: `src/semantics.ts`
Source: `src/semantics.ts:30:14`

## MIN_HUEFUL_CHROMA

Kind: `value`
Module: `src/harmony.ts`
Source: `src/harmony.ts:79:14`

## NeutralSwatchResult

Kind: `type`
Module: `src/neutral.ts`
Source: `src/neutral.ts:15:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| diagnostics | property | `ColorSwatchDiagnostics` | yes |  |
| neutral | property | `ColorSwatch` | yes |  |
| neutralKeyColor | property | `HexColor` | yes |  |

## parseHexColor

Kind: `function`
Module: `src/hex.ts`
Source: `src/hex.ts:15:1`

Parse a string as a six-digit hex color and return null when it is invalid.

### Signatures

- `(value: string) => HexColor | null`
  - value: `string`
  - returns: `HexColor | null`

## parseHexColorOrThrow

Kind: `function`
Module: `src/hex.ts`
Source: `src/hex.ts:23:1`

Parse a string as a six-digit hex color or throw when it is invalid.

### Signatures

- `(value: string) => HexColor`
  - value: `string`
  - returns: `HexColor`

## ReadableForegroundResult

Kind: `type`
Module: `src/contrast.ts`
Source: `src/contrast.ts:5:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| contrast | property | `number` | yes |  |
| foreground | property | `HexColor` | yes |  |

## resolveTonePair

Kind: `function`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:274:1`

Resolve a reviewed tone pair or report that the identifier is not canonical.

### Signatures

- `(id: string) => TonePairDefinition | undefined`
  - id: `string`
  - returns: `TonePairDefinition | undefined`

## selectColorSwatchStep

Kind: `function`
Module: `src/selection.ts`
Source: `src/selection.ts:62:1`

Select the swatch step nearest a perceptual target that passes every required contrast context.

### Signatures

- `(swatch: ColorSwatch, target: ColorSelectionTarget, contexts: readonly ColorContrastContext[], tiePolicy: ColorSwatchTiePolicy) => ColorSwatchSelectionResult`
  - contexts: `readonly ColorContrastContext[]`
  - swatch: `ColorSwatch`
  - target: `ColorSelectionTarget`
  - tiePolicy: `ColorSwatchTiePolicy`
  - returns: `ColorSwatchSelectionResult`

## selectReadableForeground

Kind: `function`
Module: `src/contrast.ts`
Source: `src/contrast.ts:43:1`

Select the strongest caller-provided foreground that meets a minimum WCAG contrast ratio.

### Signatures

- `(background: HexColor, foregrounds: readonly HexColor[], minimumContrast: number, tiePolicy: ForegroundTiePolicy) => ForegroundSelectionResult`
  - background: `HexColor`
  - foregrounds: `readonly HexColor[]`
  - minimumContrast: `number`
  - tiePolicy: `ForegroundTiePolicy`
  - returns: `ForegroundSelectionResult`

## SemanticColorReference

Kind: `type`
Module: `src/semantics.ts`
Source: `src/semantics.ts:23:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| role | property | `SemanticColorRole` | yes |  |
| step | property | `50 \| 100 \| 200 \| 300 \| 400 \| 500 \| 600 \| 700 \| 800 \| 900 \| 950` | yes |  |

## SemanticColorReferenceMap

Kind: `unknown`
Module: `src/semantics.ts`
Source: `src/semantics.ts:28:1`

## SemanticColorRole

Kind: `unknown`
Module: `src/semantics.ts`
Source: `src/semantics.ts:21:1`

## SemanticColorToken

Kind: `unknown`
Module: `src/semantics.ts`
Source: `src/semantics.ts:6:1`

## SemanticStatusSeedInput

Kind: `unknown`
Module: `src/semantic-status.ts`
Source: `src/semantic-status.ts:15:1`

## SemanticStatusSwatches

Kind: `type`
Module: `src/semantic-status.ts`
Source: `src/semantic-status.ts:17:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| diagnostics | property | `Record<Role, ColorSwatchDiagnostics>` | yes |  |
| seeds | property | `Record<Role, HexColor>` | yes |  |
| swatches | property | `Record<Role, ColorSwatch>` | yes |  |

## ThemeColorInput

Kind: `type`
Module: `src/theme-colors.ts`
Source: `src/theme-colors.ts:12:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| dark | property | `ThemeModeColorInput` | yes |  |
| light | property | `ThemeModeColorInput` | yes |  |

## ThemeColorMode

Kind: `unknown`
Module: `src/semantics.ts`
Source: `src/semantics.ts:4:1`

## ThemeMode

Kind: `unknown`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:28:1`

## ThemeModeColorInput

Kind: `type`
Module: `src/theme-colors.ts`
Source: `src/theme-colors.ts:7:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| harmony | property | `"monochromatic" \| "analogous" \| "complementary" \| "splitComplementary" \| "triadic" \| "tetradic" \| "square"` | yes |  |
| primaryColor | property | `string` | yes |  |

## TONE_PAIR_CATALOG

Kind: `value`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:266:14`

## TonePairClassification

Kind: `unknown`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:27:1`

## TonePairDefinition

Kind: `type`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:35:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| accent | property | `"jewel" \| "pastel" \| "earthy" \| "muted" \| "vivid" \| "bright" \| "fluorescent" \| "neon" \| "ice" \| "metallic"` | yes |  |
| accentTarget | property | `ToneTarget` | yes |  |
| classification | property | `TonePairClassification` | yes |  |
| constraints | property | `readonly string[]` | yes |  |
| decorativeFinish | property | `"glow" \| "material" \| undefined` | no |  |
| flatFallbackTarget | property | `ToneTarget \| undefined` | no |  |
| foundation | property | `"pastel" \| "ice" \| "neutral-light" \| "muted-light" \| "earthy-light" \| "neutral-dark" \| "jewel-dark"` | yes |  |
| foundationTarget | property | `ToneTarget` | yes |  |
| id | property | `"jewel-on-pastel" \| "jewel-on-ice" \| "jewel-on-neutral-light" \| "jewel-on-muted-light" \| "jewel-on-earthy-light" \| "jewel-on-neutral-dark" \| "jewel-on-jewel-dark" \| "pastel-on-pastel" \| "pastel-on-ice" \| "pastel-on-neutral-light" \| "pastel-on-muted-light" \| "pastel-on-earthy-light" \| "pastel-on-neutral-dark" \| "pastel-on-jewel-dark" \| "earthy-on-pastel" \| "earthy-on-ice" \| "earthy-on-neutral-light" \| "earthy-on-muted-light" \| "earthy-on-earthy-light" \| "earthy-on-neutral-dark" \| "earthy-on-jewel-dark" \| "muted-on-pastel" \| "muted-on-ice" \| "muted-on-neutral-light" \| "muted-on-muted-light" \| "muted-on-earthy-light" \| "muted-on-neutral-dark" \| "muted-on-jewel-dark" \| "vivid-on-pastel" \| "vivid-on-ice" \| "vivid-on-neutral-light" \| "vivid-on-muted-light" \| "vivid-on-earthy-light" \| "vivid-on-neutral-dark" \| "vivid-on-jewel-dark" \| "bright-on-pastel" \| "bright-on-ice" \| "bright-on-neutral-light" \| "bright-on-muted-light" \| "bright-on-earthy-light" \| "bright-on-neutral-dark" \| "bright-on-jewel-dark" \| "fluorescent-on-pastel" \| "fluorescent-on-ice" \| "fluorescent-on-neutral-light" \| "fluorescent-on-muted-light" \| "fluorescent-on-earthy-light" \| "fluorescent-on-neutral-dark" \| "fluorescent-on-jewel-dark" \| "neon-on-pastel" \| "neon-on-ice" \| "neon-on-neutral-light" \| "neon-on-muted-light" \| "neon-on-earthy-light" \| "neon-on-neutral-dark" \| "neon-on-jewel-dark" \| "ice-on-pastel" \| "ice-on-ice" \| "ice-on-neutral-light" \| "ice-on-muted-light" \| "ice-on-earthy-light" \| "ice-on-neutral-dark" \| "ice-on-jewel-dark" \| "metallic-on-pastel" \| "metallic-on-ice" \| "metallic-on-neutral-light" \| "metallic-on-muted-light" \| "metallic-on-earthy-light" \| "metallic-on-neutral-dark" \| "metallic-on-jewel-dark"` | yes |  |
| modes | property | `readonly [ThemeMode]` | yes |  |

## TonePairId

Kind: `unknown`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:26:1`

## ToneTarget

Kind: `type`
Module: `src/tone-pair-catalog.ts`
Source: `src/tone-pair-catalog.ts:30:1`

### Members

| Name | Kind | Type | Required | Description |
| --- | --- | --- | --- | --- |
| chroma | property | `number` | yes |  |
| lightness | property | `number` | yes |  |
