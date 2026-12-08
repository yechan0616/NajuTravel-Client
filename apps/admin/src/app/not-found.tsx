import { messages } from 'shared/lib/messages'
import { ButtonLink } from 'shared/ui/Button/button.index'
import { StatusMessage } from 'shared/ui/StatusMessage/status-message.index'

export default function NotFound() {
  return (
    <StatusMessage>
      <p>{messages.error.notFound}</p>
      <ButtonLink href='/events'>{messages.action.back}</ButtonLink>
    </StatusMessage>
  )
}
