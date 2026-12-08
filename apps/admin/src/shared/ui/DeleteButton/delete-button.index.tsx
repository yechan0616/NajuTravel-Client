'use client'

import { useActionState } from 'react'

import { initialFormState, type FormState } from 'shared/lib/form'
import { messages, problemMessage } from 'shared/lib/messages'

import { Button } from '../Button/button.index'

import * as S from './delete-button.styled'

type DeleteButtonProps = {
  action: (state: FormState) => Promise<FormState>
  label?: string
}

export function DeleteButton({ action, label = messages.action.delete }: DeleteButtonProps) {
  const [state, formAction, isPending] = useActionState(action, initialFormState)

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!window.confirm(messages.common.confirmDelete)) event.preventDefault()
  }

  return (
    <S.Form action={formAction} onSubmit={handleSubmit}>
      <Button type='submit' variant='danger' size='sm' disabled={isPending}>
        {label}
      </Button>
      {state.problem && <S.Error role='alert'>{problemMessage(state.problem.code)}</S.Error>}
    </S.Form>
  )
}
