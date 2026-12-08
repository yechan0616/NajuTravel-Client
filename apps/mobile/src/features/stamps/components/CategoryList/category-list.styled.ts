import styled from '@emotion/native'

export const List = styled.View(({ theme }) => ({
  gap: theme.space[4],
  padding: theme.space[5],
}))

export const Header = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.space[2],
}))
