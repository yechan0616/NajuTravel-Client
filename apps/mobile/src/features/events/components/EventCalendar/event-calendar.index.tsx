import { useTheme } from '@emotion/react'
import { CaretLeft, CaretRight } from 'phosphor-react-native'
import { useState } from 'react'

import type { Event } from '@naju/api-types'

import {
  dayOfMonth,
  isBetween,
  monthRange,
  monthWeeks,
  shiftMonth,
  today,
  yearMonthOf,
  type YearMonth,
} from 'shared/lib/date'
import { useLayout } from 'shared/lib/useLayout'
import { Glass } from 'shared/ui/Glass/glass.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useEvents } from '../../api/event-queries'
import { eventMessages } from '../../lib/messages'
import { EventRow } from '../EventRow/event-row.index'

import * as S from './event-calendar.styled'

const CARET_SIZE = 20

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
      <S.Month>
        <S.MonthHeader>
          <S.IconButton
            onPress={() => moveMonth(-1)}
            accessibilityRole='button'
            accessibilityLabel={eventMessages.previousMonth}
          >
            <Glass shape='circle' isInteractive>
              <S.IconBox>
                <CaretLeft size={CARET_SIZE} color={theme.color.text.primary} />
              </S.IconBox>
            </Glass>
          </S.IconButton>
          <Text variant='title3' accessibilityRole='header'>
            {eventMessages.monthTitle(month.year, month.month)}
          </Text>
          <S.IconButton
            onPress={() => moveMonth(1)}
            accessibilityRole='button'
            accessibilityLabel={eventMessages.nextMonth}
          >
            <Glass shape='circle' isInteractive>
              <S.IconBox>
                <CaretRight size={CARET_SIZE} color={theme.color.text.primary} />
              </S.IconBox>
            </Glass>
          </S.IconButton>
        </S.MonthHeader>

        <S.Week>
          {eventMessages.weekdays.map((weekday) => (
            <S.Cell key={weekday}>
              <Text variant='caption' tone='tertiary'>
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
              return (
                <S.Cell key={day}>
                  <S.Day
                    $isSelected={isSelected}
                    $isToday={day === currentDay}
                    onPress={() => setSelected(day)}
                    accessibilityRole='button'
                    accessibilityState={{ selected: isSelected }}
                    accessibilityLabel={eventMessages.dayLabel(dayOfMonth(day), count)}
                  >
                    <Text variant='callout' tone={isSelected ? 'inverse' : 'primary'}>
                      {dayOfMonth(day)}
                    </Text>
                  </S.Day>
                  <S.Dot $isVisible={count > 0} />
                </S.Cell>
              )
            })}
          </S.Week>
        ))}
      </S.Month>

      <S.DayEvents $isWide={isWide}>
        {events.isPending && <Loading />}
        {events.isError && <Failure error={events.error} onRetry={() => events.refetch()} />}
        {events.isSuccess && selectedEvents.length === 0 && (
          <Empty message={eventMessages.dayEmpty} />
        )}
        {selectedEvents.map((event) => (
          <EventRow key={event.id} event={event} shownDay={selected} hasDetail />
        ))}
      </S.DayEvents>
    </S.Wrapper>
  )
}
