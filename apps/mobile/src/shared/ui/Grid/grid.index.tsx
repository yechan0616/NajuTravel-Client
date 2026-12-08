import { Children } from 'react'

import { useLayout } from 'shared/lib/useLayout'

import * as S from './grid.styled'

const WIDE_COLUMNS = 2

export function Grid({ children }: { children: React.ReactNode }) {
  const { isWide } = useLayout()
  const columns = isWide ? WIDE_COLUMNS : 1

  return (
    <S.Grid>
      {Children.map(children, (child) => (
        <S.Cell $columns={columns}>{child}</S.Cell>
      ))}
    </S.Grid>
  )
}
