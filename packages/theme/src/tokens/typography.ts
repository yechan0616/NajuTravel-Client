// largeTitle, headline, body, subheadline, footnote follow Apple's Dynamic Type defaults.
const size = {
  largeTitle: 34,
  display: 32,
  title1: 28,
  title2: 24,
  title3: 20,
  headline: 17,
  body: 17,
  subheadline: 15,
  callout: 14,
  footnote: 13,
  caption: 12,
  tab: 11,
} as const

const lineHeight: Record<keyof typeof size, number> = {
  largeTitle: 41,
  display: 42,
  title1: 34,
  title2: 30,
  title3: 25,
  headline: 22,
  body: 22,
  subheadline: 20,
  callout: 20,
  footnote: 18,
  caption: 16,
  tab: 13,
}

const LETTER_SPACING_RATIO = -0.025

const letterSpacing = Object.fromEntries(
  Object.entries(size).map(([name, value]) => [
    name,
    Math.round(value * LETTER_SPACING_RATIO * 100) / 100,
  ]),
) as Record<keyof typeof size, number>

export const font = {
  size,
  lineHeight,
  letterSpacing,
  weight: {
    light: '300',
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const
