import styled from '@emotion/native'
import { GlassView } from 'expo-glass-effect'

import type { AppTheme } from '@naju/theme'

export type GlassShape = 'rounded' | 'capsule' | 'circle'

const radiusOf = (theme: AppTheme, shape: GlassShape) =>
  shape === 'rounded' ? theme.radius.lg : theme.radius.full

export const Glass = styled(GlassView)<{ $shape: GlassShape }>(({ theme, $shape }) => ({
  overflow: 'hidden',
  borderRadius: radiusOf(theme, $shape),
}))

export const Fallback = styled.View<{ $shape: GlassShape }>(({ theme, $shape }) => ({
  overflow: 'hidden',
  borderRadius: radiusOf(theme, $shape),
  borderWidth: 1,
  borderColor: theme.color.border.subtle,
  backgroundColor: theme.color.bg.fab,
}))
