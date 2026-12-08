import styled from '@emotion/native'

// Plain rows line up with Section titles (20pt from the edge).
export const Section = styled.View<{ $isPlain: boolean }>(({ theme, $isPlain }) => ({
  alignSelf: 'stretch',
  gap: theme.space[2],
  paddingHorizontal: $isPlain ? theme.space[1] : theme.space[4],
  marginBottom: theme.space[6],
}))

export const Header = styled.View(({ theme }) => ({
  paddingHorizontal: theme.space[4],
}))

export const Footer = styled.View(({ theme }) => ({
  paddingHorizontal: theme.space[4],
}))

export const Group = styled.View<{ $isPlain: boolean }>(({ theme, $isPlain }) => ({
  overflow: 'hidden',
  borderRadius: $isPlain ? 0 : theme.radius.group,
  backgroundColor: $isPlain ? 'transparent' : theme.color.bg.elevated,
}))

export const Separator = styled.View(({ theme }) => ({
  height: 0.5,
  marginLeft: theme.space[4],
  backgroundColor: theme.color.separator,
}))

export const Row = styled.Pressable(({ theme }) => ({
  minHeight: theme.size.row + theme.space[2],
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[3],
  paddingHorizontal: theme.space[4],
  paddingVertical: theme.space[3],
}))

export const Body = styled.View<{ $isCentered: boolean }>(({ theme, $isCentered }) => ({
  flex: 1,
  gap: theme.space[0.5],
  alignItems: $isCentered ? 'center' : 'stretch',
}))
