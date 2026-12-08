import type { AdminStampCategory } from '@naju/api-types'

import { messages } from 'shared/lib/messages'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { MoveButtons } from 'shared/ui/MoveButtons/move-buttons.index'
import { Table, Td } from 'shared/ui/Table/table.index'

import { moveStampCategoryAction } from '../../actions'
import { stampCategoryMessages } from '../../lib/messages'

export function StampCategoryTable({ categories }: { categories: AdminStampCategory[] }) {
  const ids = categories.map((category) => category.id)

  return (
    <Table columns={[...stampCategoryMessages.columns]} isEmpty={categories.length === 0}>
      {categories.map((category, index) => (
        <tr key={category.id}>
          <Td>
            <MoveButtons
              action={moveStampCategoryAction.bind(null, ids, index)}
              isFirst={index === 0}
              isLast={index === categories.length - 1}
            />
          </Td>
          <Td>{category.title}</Td>
          <Td>{category.slug}</Td>
          <Td>{category.stampCount}</Td>
          <Td>
            <ButtonLink size='sm' href={`/stamp-categories/${category.id}`}>
              {messages.action.edit}
            </ButtonLink>
          </Td>
        </tr>
      ))}
    </Table>
  )
}
