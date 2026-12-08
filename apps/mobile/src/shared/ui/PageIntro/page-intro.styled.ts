import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  gap: theme.space[1],
}))

export const Title = styled.Text(({ theme }) => ({
  fontSize: theme.font.size.title1,
  lineHeight: theme.font.lineHeight.title1,
  fontWeight: theme.font.weight.semibold,
  letterSpacing: theme.font.letterSpacing.title1,
  color: theme.color.text.primary,
}))

export const Description = styled.Text(({ theme }) => ({
  fontSize: theme.font.size.body,
  lineHeight: theme.font.lineHeight.body,
  color: theme.color.text.secondary,
}))
