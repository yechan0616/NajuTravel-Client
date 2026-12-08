import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  alignItems: 'center',
  gap: theme.space[2],
}))

export const DeleteLink = styled.Pressable(({ theme }) => ({
  minHeight: theme.size.touch,
  justifyContent: 'center',
  paddingHorizontal: theme.space[4],
}))

export const DeleteLabel = styled.Text(({ theme }) => ({
  fontSize: theme.font.size.caption,
  color: theme.color.text.tertiary,
  textDecorationLine: 'underline',
}))
