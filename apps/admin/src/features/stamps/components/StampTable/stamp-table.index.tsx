import type { AdminStamp } from '@naju/api-types'

import { messages } from 'shared/lib/messages'
import { VisibilityBadge } from 'shared/ui/Badge/badge.index'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { MoveButtons } from 'shared/ui/MoveButtons/move-buttons.index'
import { Cell, Table, Td } from 'shared/ui/Table/table.index'

import { moveStampAction } from '../../actions'
import { stampMessages } from '../../lib/messages'

type StampTableProps = {
  stamps: AdminStamp[]
  categoryId?: string
}

export function StampTable({ stamps, categoryId }: StampTableProps) {
  const ids = stamps.map((stamp) => stamp.id)

  return (
    <Table columns={[...stampMessages.columns]} isEmpty={stamps.length === 0}>
      {stamps.map((stamp, index) => (
        <tr key={stamp.id}>
          <Td>
            {categoryId && (
              <MoveButtons
                action={moveStampAction.bind(null, categoryId, ids, index)}
                isFirst={index === 0}
                isLast={index === stamps.length - 1}
              />
            )}
          </Td>
          <Td>{stamp.name}</Td>
          <Td>{stamp.category}</Td>
          <Td>{stamp.collectorCount}</Td>
          <Td>
            <VisibilityBadge isVisible={stamp.isVisible} />
          </Td>
          <Td>
            <Cell>
              <ButtonLink size='sm' href={`/stamps/${stamp.id}/qr`}>
                {stampMessages.qr}
              </ButtonLink>
              <ButtonLink size='sm' href={`/stamps/${stamp.id}`}>
                {messages.action.edit}
              </ButtonLink>
            </Cell>
          </Td>
        </tr>
      ))}
    </Table>
  )
}
