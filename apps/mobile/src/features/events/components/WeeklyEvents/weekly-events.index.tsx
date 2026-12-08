import { useRouter } from 'expo-router'

import { weekRange } from 'shared/lib/date'
import { ListRow, ListSection } from 'shared/ui/List/list.index'
import { Section } from 'shared/ui/Section/section.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'

import { useEvents } from '../../api/event-queries'
import { eventMessages } from '../../lib/messages'
import { EventRow } from '../EventRow/event-row.index'

export function WeeklyEvents() {
  const router = useRouter()
  const { from, to } = weekRange()
  const events = useEvents(from, to)

  return (
    <Section title={eventMessages.weekTitle} onPress={() => router.navigate('/calendar')}>
      <ListSection isPlain>
        {events.isPending && <Loading />}
        {events.isError && <Failure error={events.error} onRetry={() => events.refetch()} />}
        {events.data?.length === 0 && <ListRow title={eventMessages.weekEmpty} tone='secondary' />}
        {events.data?.map((event) => (
          <EventRow
            key={event.id}
            event={event}
            shownDay={event.startsOn < from ? from : event.startsOn}
          />
        ))}
      </ListSection>
    </Section>
  )
}
