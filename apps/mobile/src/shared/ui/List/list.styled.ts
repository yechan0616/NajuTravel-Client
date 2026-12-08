import styled from '@emotion/native'

export const Section = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  gap: theme.space[2],
  paddingHorizontal: theme.space[4],
  marginBottom: theme.space[6],
}))

export const Header = styled.View(({ theme }) => ({
  paddingHorizontal: theme.space[4],
}))

export const Footer = styled.View(({ theme }) => ({
  paddingHorizontal: theme.space[4],
}))

export const Group = styled.View(({ theme }) => ({
  overflow: 'hidden',
  borderRadius: theme.radius.group,
  backgroundColor: theme.color.bg.elevated,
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

export const Tile = styled.View<{ $color: string }>(({ theme, $color }) => ({
  width: theme.size.iconTile,
  height: theme.size.iconTile,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: theme.radius.tile,
  backgroundColor: $color,
}))
