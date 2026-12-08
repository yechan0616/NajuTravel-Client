import styled from '@emotion/native'

import type { AppTheme } from '@naju/theme'

import { Glass } from '../Glass/glass.index'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'glass'

// Capsule buttons: filled (primary), tinted (secondary), destructive, and Liquid Glass.
const palette = (theme: AppTheme, variant: ButtonVariant) => {
  if (variant === 'primary') return { bg: theme.color.brand.primary, fg: theme.color.text.inverse }
  if (variant === 'danger') return { bg: theme.color.fill.subtle, fg: theme.color.status.danger }
  if (variant === 'glass') return { bg: 'transparent', fg: theme.color.text.primary }
  return { bg: theme.color.fill.subtle, fg: theme.color.brand.primary }
}

type StyleProps = { $variant: ButtonVariant; $isFull: boolean; $isDisabled: boolean }

export const Button = styled.Pressable<StyleProps>(({ theme, $variant, $isFull, $isDisabled }) => ({
  minHeight: theme.size.button,
  paddingHorizontal: theme.space[6],
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[2],
  alignSelf: $isFull ? 'stretch' : 'auto',
  borderRadius: theme.radius.full,
  backgroundColor: palette(theme, $variant).bg,
  opacity: $isDisabled ? 0.4 : 1,
}))

export const GlassPress = styled.Pressable<{ $isFull: boolean; $isDisabled: boolean }>(
  ({ $isFull, $isDisabled }) => ({
    alignSelf: $isFull ? 'stretch' : 'auto',
    opacity: $isDisabled ? 0.4 : 1,
  }),
)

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
