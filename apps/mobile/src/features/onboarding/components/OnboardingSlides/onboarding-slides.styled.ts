import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

import type { AppTheme } from '@naju/theme'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.bg.base,
}))

export const Scroll = styled.ScrollView({
  flex: 1,
})

export const scrollContent = (theme: AppTheme) => ({
  flexGrow: 1,
  justifyContent: 'center' as const,
  width: '100%' as const,
  maxWidth: theme.size.readable,
  alignSelf: 'center' as const,
  gap: theme.space[12],
  paddingHorizontal: theme.space[8],
  paddingVertical: theme.space[8],
})

export const Features = styled.View(({ theme }) => ({
  gap: theme.space[6],
}))

export const Feature = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[4],
}))

export const FeatureIcon = styled.View(({ theme }) => ({
  width: theme.size.avatar.md + theme.space[2],
  alignItems: 'center',
}))

export const FeatureText = styled.View(({ theme }) => ({
  flex: 1,
  gap: theme.space[0.5],
}))

export const Bottom = styled.View(({ theme }) => ({
  width: '100%',
  maxWidth: theme.size.readable,
  alignSelf: 'center',
  paddingHorizontal: theme.space[6],
  paddingBottom: theme.space[4],
}))
