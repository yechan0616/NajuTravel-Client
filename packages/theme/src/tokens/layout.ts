export const space = {
  0: 0,
  0.5: 2,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
} as const

export const radius = {
  sm: 4,
  md: 8,
  tile: 7,
  thumbnail: 10,
  media: 12,
  lg: 16,
  group: 26,
  full: 9999,
} as const

export const size = {
  touch: 44,
  tabBar: 58,
  divider: 10,
  avatar: {
    sm: 32,
    md: 40,
    lg: 64,
    xl: 88,
  },
  button: 50,
  row: 44,
  iconTile: 30,
  dateTile: 44,
  calendarDay: 40,
  thumbnail: 56,
  shelf: { width: 136, height: 180 },
  progress: 6,
  fab: 60,
  readable: 520,
  contentMax: 1040,
  adminSidebar: 240,
  adminContent: 1080,
} as const

export const breakpoint = {
  wide: 600,
} as const

export const zIndex = {
  base: 0,
  fab: 10,
  header: 20,
  overlay: 30,
  modal: 40,
} as const
