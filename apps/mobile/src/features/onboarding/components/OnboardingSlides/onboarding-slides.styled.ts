import styled from '@emotion/native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const Wrapper = styled(SafeAreaView)(({ theme }) => ({
  flex: 1,
  width: '100%',
  maxWidth: theme.size.readable,
  alignSelf: 'center',
  paddingHorizontal: theme.space[5],
  paddingBottom: theme.space[5],
  backgroundColor: theme.color.bg.base,
}))

export const Center = styled.View(({ theme }) => ({
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[8],
}))

export const IconCircle = styled.View(({ theme }) => ({
  padding: theme.space[6],
  borderRadius: theme.radius.full,
  backgroundColor: theme.color.bg.info,
}))

export const Bottom = styled.View(({ theme }) => ({
  alignItems: 'center',
  gap: theme.space[8],
}))

export const Dots = styled.View(({ theme }) => ({
  flexDirection: 'row',
  gap: theme.space[2],
}))

export const Dot = styled.View<{ $isActive: boolean }>(({ theme, $isActive }) => ({
  width: $isActive ? theme.space[8] : theme.space[2],
  height: theme.space[2],
  borderRadius: theme.radius.full,
  backgroundColor: $isActive ? theme.color.brand.primary : theme.color.border.subtle,
}))
