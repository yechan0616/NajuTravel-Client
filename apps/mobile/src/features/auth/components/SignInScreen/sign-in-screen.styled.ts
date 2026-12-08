import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  width: '100%',
  maxWidth: theme.size.readable,
  alignSelf: 'center',
  paddingHorizontal: theme.space[6],
  paddingBottom: theme.space[4],
  backgroundColor: theme.color.bg.base,
}))

export const Intro = styled.View(({ theme }) => ({
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[3],
}))

// A squircle-like tile in the brand teal, standing in for the app icon.
export const AppIcon = styled.View(({ theme }) => ({
  width: theme.size.avatar.xl,
  height: theme.size.avatar.xl,
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: theme.space[3],
  borderRadius: theme.radius.group - 4,
  borderCurve: 'continuous',
  backgroundColor: theme.color.brand.teal,
}))

export const Bottom = styled.View(({ theme }) => ({
  gap: theme.space[3],
}))
