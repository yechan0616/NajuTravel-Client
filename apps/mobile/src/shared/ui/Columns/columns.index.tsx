import { useLayout } from 'shared/lib/useLayout'

import * as S from './columns.styled'

type ColumnsProps = {
  start: React.ReactNode
  end: React.ReactNode
}

export function Columns({ start, end }: ColumnsProps) {
  const { isWide } = useLayout()
  return (
    <S.Row $isWide={isWide}>
      <S.Column $isWide={isWide}>{start}</S.Column>
      <S.Column $isWide={isWide}>{end}</S.Column>
    </S.Row>
  )
}
