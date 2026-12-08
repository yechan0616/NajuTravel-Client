'use client'

import { messages } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'
import { StatusMessage } from 'shared/ui/StatusMessage/status-message.index'

export default function ConsoleError({ reset }: { error: Error; reset: () => void }) {
  return (
    <StatusMessage>
      <p>{messages.error.title}</p>
      <Button onClick={reset}>{messages.error.retry}</Button>
    </StatusMessage>
  )
}
