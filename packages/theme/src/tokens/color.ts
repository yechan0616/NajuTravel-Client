const palette = {
  black: '#000000',
  white: '#FFFFFF',
  gray50: '#F9F9FA',
  gray900: '#1C1D20',
  gray950: '#111214',
  blue400: '#3D95FF',
  blue500: '#0075FF',
  blue50: '#E6F1FD',
  blue950: '#0E2238',
  indigo50: '#EDEEFC',
  indigo900: '#23254A',
  teal500: '#2DBAAF',
  gold500: '#DBB400',
  pink500: '#FB57A0',
  red500: '#FF4D4F',
}

const black = (alpha: number) => `rgba(0, 0, 0, ${alpha})`
const white = (alpha: number) => `rgba(255, 255, 255, ${alpha})`

export const lightColor = {
  brand: {
    primary: palette.blue500,
    teal: palette.teal500,
    gold: palette.gold500,
  },
  accent: {
    pink: palette.pink500,
  },
  status: {
    danger: palette.red500,
  },
  bg: {
    base: palette.white,
    subtle: palette.gray50,
    info: palette.blue50,
    fab: palette.indigo50,
    camera: palette.black,
  },
  text: {
    primary: black(1),
    secondary: black(0.8),
    tertiary: black(0.4),
    faint: black(0.2),
    inverse: palette.white,
  },
  border: {
    subtle: black(0.1),
  },
  fill: {
    subtle: black(0.04),
  },
}

export const darkColor: typeof lightColor = {
  brand: {
    primary: palette.blue400,
    teal: palette.teal500,
    gold: palette.gold500,
  },
  accent: {
    pink: palette.pink500,
  },
  status: {
    danger: palette.red500,
  },
  bg: {
    base: palette.gray950,
    subtle: palette.gray900,
    info: palette.blue950,
    fab: palette.indigo900,
    camera: palette.black,
  },
  text: {
    primary: white(1),
    secondary: white(0.8),
    tertiary: white(0.4),
    faint: white(0.2),
    inverse: palette.gray950,
  },
  border: {
    subtle: white(0.15),
  },
  fill: {
    subtle: white(0.08),
  },
}
