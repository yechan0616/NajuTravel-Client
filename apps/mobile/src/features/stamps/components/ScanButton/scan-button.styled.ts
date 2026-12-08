import styled from '@emotion/native'
import { Animated } from 'react-native'

export const Wrapper = styled.View(({ theme }) => ({
  position: 'absolute',
  right: theme.space[5],
  bottom: theme.space[5],
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[2],
  zIndex: theme.zIndex.fab,
}))

export const Tooltip = styled(Animated.View)(({ theme }) => ({
  paddingHorizontal: theme.space[3],
  paddingVertical: theme.space[2],
  borderRadius: theme.radius.sm,
  backgroundColor: theme.color.accent.pink,
}))

export const Button = styled.Pressable(({ theme }) => ({
  padding: theme.space[4],
  borderRadius: theme.radius.full,
  backgroundColor: theme.color.bg.fab,
  shadowColor: theme.color.text.primary,
  shadowOpacity: 0.12,
  shadowRadius: theme.space[2],
  shadowOffset: { width: 0, height: theme.space[1] },
}))
