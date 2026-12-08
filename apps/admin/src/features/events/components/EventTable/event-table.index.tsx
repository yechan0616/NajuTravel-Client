import type { AdminEvent } from '@naju/api-types'

import { formatPeriod } from 'shared/lib/date'
import { messages } from 'shared/lib/messages'
import { VisibilityBadge } from 'shared/ui/Badge/badge.index'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { Table, Td } from 'shared/ui/Table/table.index'

import { eventMessages } from '../../lib/messages'

export function EventTable({ events }: { events: AdminEvent[] }) {
  return (
    <Table columns={[...eventMessages.columns]} isEmpty={events.length === 0}>
      {events.map((event) => (
        <tr key={event.id}>
          <Td>{formatPeriod(event.startsOn, event.endsOn)}</Td>
          <Td>{event.title}</Td>
          <Td>{event.location}</Td>
          <Td>
            <VisibilityBadge isVisible={event.isVisible} />
          </Td>
          <Td>
            <ButtonLink size='sm' href={`/events/${event.id}`}>
              {messages.action.edit}
            </ButtonLink>
          </Td>
        </tr>
      ))}
    </Table>
  )
}
