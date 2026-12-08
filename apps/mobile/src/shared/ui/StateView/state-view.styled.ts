import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.space[3],
  paddingVertical: theme.space[8],
}))
