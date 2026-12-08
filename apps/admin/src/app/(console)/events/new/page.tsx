import { EventForm, eventMessages } from 'features/events'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

export default function NewEventPage() {
  return (
    <>
      <PageHeader title={eventMessages.newTitle} />
      <EventForm />
    </>
  )
}
