import { darkColor, lightColor } from './tokens/color'
import { breakpoint, radius, size, space, zIndex } from './tokens/layout'
import { font } from './tokens/typography'

export const lightTheme = {
  color: lightColor,
  font,
  space,
  radius,
  size,
  zIndex,
  breakpoint,
}

export type AppTheme = typeof lightTheme

export const darkTheme: AppTheme = { ...lightTheme, color: darkColor }
