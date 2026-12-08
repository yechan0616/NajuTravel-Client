import styled from '@emotion/native'

export const Section = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  gap: theme.space[3],
  paddingHorizontal: theme.space[4],
  marginBottom: theme.space[6],
}))

export const Header = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'baseline',
  justifyContent: 'space-between',
  paddingHorizontal: theme.space[1],
}))
