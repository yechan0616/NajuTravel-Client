import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  backgroundColor: theme.color.bg.grouped,
}))

export const Scroll = styled.ScrollView({
  flex: 1,
})

export const Content = styled.View(({ theme }) => ({
  width: '100%',
  maxWidth: theme.size.contentMax,
  alignSelf: 'center',
  paddingTop: theme.space[2],
  paddingBottom: theme.space[4],
}))
