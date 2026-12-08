import { useTheme } from '@emotion/react'
import { useState } from 'react'

import type { Event } from '@naju/api-types'

import {
  dayOfMonth,
  formatLongDate,
  isBetween,
  monthRange,
  monthWeeks,
  shiftMonth,
  today,
  yearMonthOf,
  type YearMonth,
} from 'shared/lib/date'
import { useLayout } from 'shared/lib/useLayout'
import { Icon } from 'shared/ui/Icon/icon.index'
import { ListRow, ListSection } from 'shared/ui/List/list.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useEvents } from '../../api/event-queries'
import { eventMessages } from '../../lib/messages'
import { EventRow } from '../EventRow/event-row.index'

import * as S from './event-calendar.styled'

const CHEVRON_SIZE = 18

const eventsOn = (events: Event[], day: string) =>
  events.filter((event) => isBetween(day, event.startsOn, event.endsOn))

export function EventCalendar() {
  const theme = useTheme()
  const { isWide } = useLayout()
  const currentDay = today()
  const [month, setMonth] = useState<YearMonth>(() => yearMonthOf(currentDay))
  const [selected, setSelected] = useState(currentDay)
  const { from, to } = monthRange(month)
  const events = useEvents(from, to)
  const all = events.data ?? []

  const moveMonth = (amount: number) => {
    const next = shiftMonth(month, amount)
    setMonth(next)
    setSelected(monthRange(next).from)
  }

  const selectedEvents = eventsOn(all, selected)

  return (
    <S.Wrapper $isWide={isWide}>
      <S.Pane>
        <S.Card>
          <S.MonthHeader>
            <Text variant='headline' accessibilityRole='header'>
              {eventMessages.monthTitle(month.year, month.month)}
            </Text>
            <S.MonthButtons>
              <S.IconButton
                onPress={() => moveMonth(-1)}
                accessibilityRole='button'
                accessibilityLabel={eventMessages.previousMonth}
              >
                <Icon
                  name='chevron.left'
                  size={CHEVRON_SIZE}
                  color={theme.color.brand.primary}
                  weight='semibold'
                />
              </S.IconButton>
              <S.IconButton
                onPress={() => moveMonth(1)}
                accessibilityRole='button'
                accessibilityLabel={eventMessages.nextMonth}
              >
                <Icon
                  name='chevron.right'
                  size={CHEVRON_SIZE}
                  color={theme.color.brand.primary}
                  weight='semibold'
                />
              </S.IconButton>
            </S.MonthButtons>
          </S.MonthHeader>

          <S.Week>
            {eventMessages.weekdays.map((weekday) => (
              <S.Cell key={weekday}>
                <Text variant='caption' tone='tertiary' weight='semibold'>
                  {weekday}
                </Text>
              </S.Cell>
            ))}
          </S.Week>
          {monthWeeks(month).map((week, weekIndex) => (
            <S.Week key={week.find(Boolean) ?? weekIndex}>
              {week.map((day, dayIndex) => {
                if (!day) return <S.Cell key={`empty-${dayIndex}`} />
                const count = eventsOn(all, day).length
                const isSelected = day === selected
                const isToday = day === currentDay
                return (
                  <S.Cell key={day}>
                    <S.Day
                      $isSelected={isSelected}
                      onPress={() => setSelected(day)}
                      accessibilityRole='button'
                      accessibilityState={{ selected: isSelected }}
                      accessibilityLabel={eventMessages.dayLabel(dayOfMonth(day), count)}
                    >
                      <Text
                        variant='body'
                        weight={isSelected || isToday ? 'semibold' : 'regular'}
                        tone={isSelected ? 'inverse' : isToday ? 'brand' : 'primary'}
                      >
                        {dayOfMonth(day)}
                      </Text>
                    </S.Day>
                    <S.Dot $isVisible={count > 0} />
                  </S.Cell>
                )
              })}
            </S.Week>
          ))}
        </S.Card>
      </S.Pane>

      <S.Pane>
        <ListSection header={formatLongDate(selected)} isPlain>
          {events.isPending && <Loading />}
          {events.isError && <Failure error={events.error} onRetry={() => events.refetch()} />}
          {events.isSuccess && selectedEvents.length === 0 && (
            <ListRow title={eventMessages.dayEmpty} tone='secondary' />
          )}
          {selectedEvents.map((event) => (
            <EventRow key={event.id} event={event} shownDay={selected} hasDetail />
          ))}
        </ListSection>
      </S.Pane>
    </S.Wrapper>
  )
}
