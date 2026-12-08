import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'flex-end',
  justifyContent: 'space-between',
  gap: theme.space[3],
  paddingHorizontal: theme.space[5],
  paddingTop: theme.space[2],
  paddingBottom: theme.space[4],
}))

export const Text = styled.View({
  flex: 1,
})
