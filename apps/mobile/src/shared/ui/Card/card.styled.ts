import styled from '@emotion/native'

export const Card = styled.Pressable(({ theme }) => ({
  alignSelf: 'stretch',
  gap: theme.space[1],
  padding: theme.space[5],
  borderRadius: theme.radius.lg,
  backgroundColor: theme.color.fill.subtle,
}))
