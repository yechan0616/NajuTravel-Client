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
  justifyContent: 'center',
  gap: theme.space[4],
}))

export const Tagline = styled.View(({ theme }) => ({
  gap: theme.space[1],
}))
