import type { Event } from '@naju/api-types'

import { dayOfMonth, formatShortDate, weekdayOf } from 'shared/lib/date'
import { ListRow } from 'shared/ui/List/list.index'
import { Text } from 'shared/ui/Text/text.index'

import { eventMessages } from '../../lib/messages'

import * as S from './event-row.styled'

type EventRowProps = {
  event: Event
  shownDay: string
  hasDetail?: boolean
}

const period = (event: Event) =>
  event.startsOn === event.endsOn
    ? formatShortDate(event.startsOn)
    : `${formatShortDate(event.startsOn)} ~ ${formatShortDate(event.endsOn)}`

// The date tile mirrors the Calendar app icon: weekday in red over the day number.
export function EventRow({ event, shownDay, hasDetail = false }: EventRowProps) {
  return (
    <ListRow
      title={event.title}
      subtitle={
        hasDetail ? [period(event), event.location].filter(Boolean).join(' · ') : event.location
      }
      note={hasDetail ? event.description : null}
      leading={
        <S.DateTile>
          <Text variant='caption' tone='danger' weight='semibold'>
            {eventMessages.weekdays[weekdayOf(shownDay)]}
          </Text>
          <Text variant='title3' weight='regular'>
            {dayOfMonth(shownDay)}
          </Text>
        </S.DateTile>
      }
    />
  )
}
