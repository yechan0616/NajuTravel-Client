import styled from '@emotion/native'

import type { AppTheme } from '@naju/theme'

import { Glass } from '../Glass/glass.index'

export type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'outline' | 'glass'

const palette = (theme: AppTheme, variant: ButtonVariant) => {
  if (variant === 'primary')
    return { bg: theme.color.brand.primary, fg: theme.color.text.inverse, border: 'transparent' }
  if (variant === 'danger')
    return { bg: theme.color.status.danger, fg: theme.color.text.inverse, border: 'transparent' }
  if (variant === 'outline')
    return { bg: 'transparent', fg: theme.color.text.primary, border: theme.color.border.subtle }
  if (variant === 'glass')
    return { bg: 'transparent', fg: theme.color.text.primary, border: 'transparent' }
  return { bg: theme.color.fill.subtle, fg: theme.color.text.primary, border: 'transparent' }
}

type StyleProps = { $variant: ButtonVariant; $isFull: boolean; $isDisabled: boolean }

export const Button = styled.Pressable<StyleProps>(({ theme, $variant, $isFull, $isDisabled }) => ({
  minHeight: theme.size.touch + theme.space[1],
  paddingHorizontal: theme.space[5],
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[2],
  alignSelf: $isFull ? 'stretch' : 'auto',
  borderRadius: $variant === 'outline' ? theme.radius.full : theme.radius.lg,
  borderWidth: 1,
  borderColor: palette(theme, $variant).border,
  backgroundColor: palette(theme, $variant).bg,
  opacity: $isDisabled ? 0.5 : 1,
}))

export const GlassPress = styled.Pressable<{ $isFull: boolean; $isDisabled: boolean }>(
  ({ $isFull, $isDisabled }) => ({
    alignSelf: $isFull ? 'stretch' : 'auto',
    opacity: $isDisabled ? 0.5 : 1,
  }),
)

export const GlassFill = styled(Glass)(({ theme }) => ({
  minHeight: theme.size.touch + theme.space[1],
  paddingHorizontal: theme.space[5],
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[2],
}))

export const Label = styled.Text<{ $variant: ButtonVariant }>(({ theme, $variant }) => ({
  fontSize: theme.font.size.callout,
  lineHeight: theme.font.lineHeight.callout,
  fontWeight: theme.font.weight.semibold,
  color: palette(theme, $variant).fg,
}))
