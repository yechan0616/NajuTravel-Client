import styled from '@emotion/native'

export const Grid = styled.View(({ theme }) => ({
  flexDirection: 'row',
  flexWrap: 'wrap',
  padding: theme.space[5] - theme.space[2],
}))

export const Cell = styled.View<{ $columns: number }>(({ theme, $columns }) => ({
  width: `${100 / $columns}%`,
  padding: theme.space[2],
}))
