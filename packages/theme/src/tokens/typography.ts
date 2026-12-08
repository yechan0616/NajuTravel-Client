const size = {
  display: 32,
  title1: 28,
  title2: 24,
  title3: 20,
  body: 15,
  callout: 14,
  caption: 12,
  tab: 11,
} as const

const lineHeight: Record<keyof typeof size, number> = {
  display: 42,
  title1: 38,
  title2: 34,
  title3: 28,
  body: 22,
  callout: 20,
  caption: 18,
  tab: 16,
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
    semibold: '600',
  },
} as const
