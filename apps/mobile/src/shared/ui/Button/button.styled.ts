import styled from '@emotion/native'

import type { AppTheme } from '@naju/theme'

import { Glass } from '../Glass/glass.index'

export type ButtonVariant = 'primary' | 'secondary' | 'glass'

// Capsule buttons: filled (primary), gray with a blue label (secondary), and Liquid Glass.
const palette = (theme: AppTheme, variant: ButtonVariant) => {
  if (variant === 'primary') return { bg: theme.color.brand.primary, fg: theme.color.text.inverse }
  if (variant === 'glass') return { bg: 'transparent', fg: theme.color.text.primary }
  return { bg: theme.color.fill.subtle, fg: theme.color.brand.primary }
}

type StyleProps = { $variant: ButtonVariant; $isFull: boolean }

export const Button = styled.Pressable<StyleProps>(({ theme, $variant, $isFull }) => ({
  minHeight: theme.size.button,
  paddingHorizontal: theme.space[6],
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[2],
  alignSelf: $isFull ? 'stretch' : 'auto',
  borderRadius: theme.radius.full,
  backgroundColor: palette(theme, $variant).bg,
}))

export const GlassPress = styled.Pressable<{ $isFull: boolean }>(({ $isFull }) => ({
  alignSelf: $isFull ? 'stretch' : 'auto',
}))

export const GlassFill = styled(Glass)(({ theme }) => ({
  minHeight: theme.size.button,
  paddingHorizontal: theme.space[6],
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[2],
}))

export const Label = styled.Text<{ $variant: ButtonVariant }>(({ theme, $variant }) => ({
  fontSize: theme.font.size.headline,
  lineHeight: theme.font.lineHeight.headline,
  fontWeight: theme.font.weight.semibold,
  color: palette(theme, $variant).fg,
}))
