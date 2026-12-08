import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  borderRadius: theme.radius.lg,
  backgroundColor: theme.color.fill.subtle,
}))

export const Header = styled.Pressable(({ theme }) => ({
  minHeight: theme.size.touch,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.space[4],
}))

export const List = styled.View(({ theme }) => ({
  gap: theme.space[3],
  paddingHorizontal: theme.space[4],
  paddingBottom: theme.space[4],
}))

export const Item = styled.View(({ theme }) => ({
  gap: theme.space[0],
}))
