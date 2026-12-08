import styled from '@emotion/native'

export const Row = styled.View<{ $isWide: boolean }>(({ $isWide }) => ({
  flexDirection: $isWide ? 'row' : 'column',
  alignItems: $isWide ? 'flex-start' : 'stretch',
}))

export const Column = styled.View<{ $isWide: boolean }>(({ $isWide }) => ({
  flex: $isWide ? 1 : 0,
  minWidth: 0,
}))
