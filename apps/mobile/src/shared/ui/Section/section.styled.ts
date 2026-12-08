import styled from '@emotion/native'

export const Section = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  gap: theme.space[3],
  marginBottom: theme.space[8],
}))

export const Header = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingHorizontal: theme.space[5],
}))

export const Title = styled.Pressable(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[1],
}))
