import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.space[3],
  paddingHorizontal: theme.space[5],
  paddingTop: theme.space[2],
  paddingBottom: theme.space[5],
}))

export const Title = styled.View({
  flex: 1,
})
