'use client'

import { useActionState } from 'react'

import { initialFormState } from 'shared/lib/form'
import { problemMessage } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'

import { reissueQrCodeAction } from '../../actions'
import { stampMessages } from '../../lib/messages'

export function ReissueQrButton({ stampId }: { stampId: string }) {
  const [state, action, isPending] = useActionState(
    reissueQrCodeAction.bind(null, stampId),
    initialFormState,
  )

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!window.confirm(stampMessages.reissueConfirm)) event.preventDefault()
  }

  return (
    <form action={action} onSubmit={handleSubmit}>
      <Button type='submit' variant='danger' size='sm' disabled={isPending}>
        {stampMessages.reissue}
      </Button>
      {state.problem && <p role='alert'>{problemMessage(state.problem.code)}</p>}
    </form>
  )
}
