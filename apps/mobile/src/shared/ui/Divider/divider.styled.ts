import styled from '@emotion/native'

export const Divider = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  height: theme.size.divider,
  backgroundColor: theme.color.fill.subtle,
}))
