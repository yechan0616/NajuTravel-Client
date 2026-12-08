import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  width: '100%',
  maxWidth: theme.size.readable,
  alignSelf: 'center',
  justifyContent: 'center',
  gap: theme.space[8],
  paddingHorizontal: theme.space[5],
  backgroundColor: theme.color.bg.base,
}))

export const Intro = styled.View(({ theme }) => ({
  gap: theme.space[1],
}))

export const Logo = styled.View(({ theme }) => ({
  marginBottom: theme.space[3],
}))
