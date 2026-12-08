import styled from '@emotion/native'

export const List = styled.View({
  alignSelf: 'stretch',
})

export const Item = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingVertical: theme.space[3],
  borderBottomWidth: 1,
  borderBottomColor: theme.color.border.subtle,
}))
