import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

// grouped: settings-like lists on gray; base: content screens on plain white/black.
export type ScreenBackground = 'grouped' | 'base'

export const Wrapper = styled(SafeAreaView)<{ $background: ScreenBackground }>(
  ({ theme, $background }) => ({
    flex: 1,
    backgroundColor: theme.color.bg[$background],
  }),
)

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
