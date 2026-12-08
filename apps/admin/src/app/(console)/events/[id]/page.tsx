import { EventForm, deleteEventAction, eventMessages } from 'features/events'
import { getEvent } from 'features/events/api'
import { DeleteButton } from 'shared/ui/DeleteButton/delete-button.index'
import { PageHeader } from 'shared/ui/PageHeader/page-header.index'

type Props = { params: Promise<{ id: string }> }

export default async function EditEventPage({ params }: Props) {
  const { id } = await params
  const event = await getEvent(id)

  return (
    <>
      <PageHeader
        title={eventMessages.editTitle}
        actions={<DeleteButton action={deleteEventAction.bind(null, id)} />}
      />
      <EventForm event={event} />
    </>
  )
}
