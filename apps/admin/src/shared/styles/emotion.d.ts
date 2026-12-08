import '@emotion/react'
import type { AppTheme } from '@naju/theme'

declare module '@emotion/react' {
  export interface Theme extends AppTheme {}
}
