import type { Event } from '@naju/api-types'

import { dayOfMonth, formatShortDate } from 'shared/lib/date'
import { Text } from 'shared/ui/Text/text.index'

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

export function EventRow({ event, shownDay, hasDetail = false }: EventRowProps) {
  return (
    <S.Row>
      <S.Day>
        <Text variant='callout' weight='semibold'>
          {dayOfMonth(shownDay)}
        </Text>
      </S.Day>
      <S.Body>
        <Text variant='body' weight='semibold'>
          {event.title}
        </Text>
        {hasDetail && (
          <>
            <Text variant='caption' tone='secondary'>
              {[period(event), event.location].filter(Boolean).join(' · ')}
            </Text>
            {event.description ? (
              <Text variant='caption' tone='tertiary'>
                {event.description}
              </Text>
            ) : null}
          </>
        )}
      </S.Body>
    </S.Row>
  )
}
