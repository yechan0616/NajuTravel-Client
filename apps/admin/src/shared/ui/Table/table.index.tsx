import { messages } from 'shared/lib/messages'

import * as S from './table.styled'

type TableProps = {
  columns: string[]
  isEmpty: boolean
  children: React.ReactNode
}

export function Table({ columns, isEmpty, children }: TableProps) {
  return (
    <S.Table>
      <thead>
        <tr>
          {columns.map((column) => (
            <S.Th key={column}>{column}</S.Th>
          ))}
        </tr>
      </thead>
      <tbody>
        {isEmpty ? (
          <tr>
            <S.Empty colSpan={columns.length}>{messages.common.empty}</S.Empty>
          </tr>
        ) : (
          children
        )}
      </tbody>
    </S.Table>
  )
}

export const Td = S.Td
export const Cell = S.Cell
