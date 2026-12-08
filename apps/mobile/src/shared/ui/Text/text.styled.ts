import styled from '@emotion/native'

import type { AppTheme } from '@naju/theme'

export type TextVariant = keyof AppTheme['font']['size']
export type TextTone =
  'primary' | 'secondary' | 'tertiary' | 'brand' | 'teal' | 'gold' | 'danger' | 'inverse'
export type TextWeight = keyof AppTheme['font']['weight']

const toneColor = (theme: AppTheme, tone: TextTone) => {
  if (tone === 'brand') return theme.color.brand.primary
  if (tone === 'teal') return theme.color.brand.teal
  if (tone === 'gold') return theme.color.brand.gold
  if (tone === 'danger') return theme.color.status.danger
  return theme.color.text[tone]
}

type StyleProps = {
  $variant: TextVariant
  $tone: TextTone
  $weight: TextWeight
  $isCentered: boolean
}

// No custom letter spacing: the system font applies its own optical tracking per size.
export const Text = styled.Text<StyleProps>(({ theme, $variant, $tone, $weight, $isCentered }) => ({
  fontSize: theme.font.size[$variant],
  lineHeight: theme.font.lineHeight[$variant],
  fontWeight: theme.font.weight[$weight],
  color: toneColor(theme, $tone),
  textAlign: $isCentered ? 'center' : 'auto',
}))
