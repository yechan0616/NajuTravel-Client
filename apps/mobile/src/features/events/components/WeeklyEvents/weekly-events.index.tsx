import { useTheme } from '@emotion/react'
import { useRouter } from 'expo-router'
import { CaretRight } from 'phosphor-react-native'

import { weekRange } from 'shared/lib/date'
import { Button } from 'shared/ui/Button/button.index'
import { Empty, Failure, Loading } from 'shared/ui/StateView/state-view.index'

import { useEvents } from '../../api/event-queries'
import { eventMessages } from '../../lib/messages'
import { EventRow } from '../EventRow/event-row.index'

import * as S from './weekly-events.styled'

const CARET_SIZE = 16

export function WeeklyEvents() {
  const theme = useTheme()
  const router = useRouter()
  const { from, to } = weekRange()
  const events = useEvents(from, to)

  return (
    <S.Wrapper>
      {events.isPending && <Loading />}
      {events.isError && <Failure error={events.error} onRetry={() => events.refetch()} />}
      {events.data?.length === 0 && <Empty message={eventMessages.weekEmpty} />}
      {events.data?.map((event) => (
        <EventRow
          key={event.id}
          event={event}
          shownDay={event.startsOn < from ? from : event.startsOn}
        />
      ))}
      <S.More>
        <Button
          label={eventMessages.more}
          variant='outline'
          onPress={() => router.push('/calendar')}
          icon={<CaretRight size={CARET_SIZE} color={theme.color.text.primary} />}
        />
      </S.More>
    </S.Wrapper>
  )
}
