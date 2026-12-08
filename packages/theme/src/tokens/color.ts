// Apple system colors (light / dark) so the app sits naturally next to first-party iOS apps.
const light = {
  blue: '#007AFF',
  green: '#34C759',
  orange: '#FF9500',
  red: '#FF3B30',
  pink: '#FF2D55',
  purple: '#AF52DE',
  indigo: '#5856D6',
  teal: '#30B0C7',
  yellow: '#FFCC00',
}

const dark: typeof light = {
  blue: '#0A84FF',
  green: '#30D158',
  orange: '#FF9F0A',
  red: '#FF453A',
  pink: '#FF375F',
  purple: '#BF5AF2',
  indigo: '#5E5CE6',
  teal: '#40C8E0',
  yellow: '#FFD60A',
}

const palette = {
  black: '#000000',
  white: '#FFFFFF',
  gray6: '#F2F2F7',
  gray6Dark: '#1C1C1E',
  gray5Dark: '#2C2C2E',
  blueTint: '#E5F1FF',
  blueTintDark: '#0A2540',
  brandTeal: '#2DBAAF',
  brandGold: '#DBB400',
}

const label = (alpha: number) => `rgba(60, 60, 67, ${alpha})`
const labelDark = (alpha: number) => `rgba(235, 235, 245, ${alpha})`

export const lightColor = {
  brand: {
    primary: light.blue,
    teal: palette.brandTeal,
    gold: palette.brandGold,
  },
  accent: {
    ...light,
  },
  status: {
    danger: light.red,
    success: light.green,
  },
  bg: {
    base: palette.white,
    subtle: palette.gray6,
    grouped: palette.gray6,
    elevated: palette.white,
    info: palette.blueTint,
    fab: palette.gray6,
    camera: palette.black,
  },
  text: {
    primary: palette.black,
    secondary: label(0.6),
    tertiary: label(0.3),
    faint: label(0.18),
    inverse: palette.white,
  },
  border: {
    subtle: label(0.18),
  },
  separator: label(0.29),
  fill: {
    subtle: 'rgba(120, 120, 128, 0.12)',
  },
}

export const darkColor: typeof lightColor = {
  brand: {
    primary: dark.blue,
    teal: palette.brandTeal,
    gold: palette.brandGold,
  },
  accent: {
    ...dark,
  },
  status: {
    danger: dark.red,
    success: dark.green,
  },
  bg: {
    base: palette.black,
    subtle: palette.gray6Dark,
    grouped: palette.black,
    elevated: palette.gray6Dark,
    info: palette.blueTintDark,
    fab: palette.gray5Dark,
    camera: palette.black,
  },
  text: {
    primary: palette.white,
    secondary: labelDark(0.6),
    tertiary: labelDark(0.3),
    faint: labelDark(0.18),
    inverse: palette.white,
  },
  border: {
    subtle: 'rgba(84, 84, 88, 0.48)',
  },
  separator: 'rgba(84, 84, 88, 0.65)',
  fill: {
    subtle: 'rgba(118, 118, 128, 0.24)',
  },
}
