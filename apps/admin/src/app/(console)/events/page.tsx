import { EventTable, eventMessages } from 'features/events'
import { getEvents } from 'features/events/api'
import { monthRange } from 'shared/lib/date'
import { messages } from 'shared/lib/messages'
import { pageParam, withParams } from 'shared/lib/search-params'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { Filter, FilterInput, FilterLabel } from 'shared/ui/Filter/filter.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'
import { Pagination } from 'shared/ui/Pagination/pagination.index'

type Props = { searchParams: Promise<{ month?: string; page?: string }> }

export default async function EventsPage({ searchParams }: Props) {
  const { month, page } = await searchParams
  const range = monthRange(month)
  const events = await getEvents({ ...range, page: pageParam(page) })

  return (
    <>
      <PageHeader
        title={eventMessages.title}
        description={eventMessages.description}
        actions={
          <ButtonLink variant='primary' href='/events/new'>
            {messages.action.create}
          </ButtonLink>
        }
      />
      <Filter>
        <FilterLabel>
          {eventMessages.month}
          <FilterInput type='month' name='month' defaultValue={range ? month : ''} />
        </FilterLabel>
      </Filter>
      <EventTable events={events.items} />
      <Pagination
        page={events.page}
        totalPages={events.totalPages}
        href={(target) => withParams('/events', { month: range ? month : undefined, page: target })}
      />
    </>
  )
}
