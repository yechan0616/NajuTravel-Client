import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  padding: theme.space[5],
  gap: theme.space[2],
  backgroundColor: theme.color.bg.base,
}))
