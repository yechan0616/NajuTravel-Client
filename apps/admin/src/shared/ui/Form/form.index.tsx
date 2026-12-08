'use client'

import { createContext, startTransition, useContext, type ComponentProps } from 'react'

import { hasFieldError, type FormState } from 'shared/lib/form'
import { messages, problemMessage } from 'shared/lib/messages'

import { Button } from '../Button/button.index'

import * as S from './form.styled'

const PendingContext = createContext(false)

type FormProps = {
  action: (form: FormData) => void
  isPending: boolean
  children: React.ReactNode
}

// Calling the action ourselves keeps typed values: a <form action> resets its inputs after every submit.
export function Form({ action, isPending, children }: FormProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    startTransition(() => action(form))
  }

  return (
    <PendingContext.Provider value={isPending}>
      <S.Form onSubmit={handleSubmit} aria-busy={isPending}>
        {children}
      </S.Form>
    </PendingContext.Provider>
  )
}

export const FormRow = S.Row
export const FormActions = S.Actions

type FieldProps = {
  label: string
  hint?: string
  isInvalid?: boolean
  children: React.ReactNode
}

export function Field({ label, hint, isInvalid, children }: FieldProps) {
  return (
    <S.Field>
      <S.Label>{label}</S.Label>
      {children}
      {hint && <S.Hint>{hint}</S.Hint>}
      {isInvalid && <S.FieldError>{messages.common.invalidField}</S.FieldError>}
    </S.Field>
  )
}

type ControlProps = { state: FormState; name: string }

export function Input({ state, name, ...props }: ControlProps & ComponentProps<'input'>) {
  return <S.Input name={name} aria-invalid={hasFieldError(state, name)} {...props} />
}

export function TextArea({ state, name, ...props }: ControlProps & ComponentProps<'textarea'>) {
  return <S.TextArea name={name} aria-invalid={hasFieldError(state, name)} {...props} />
}

export function Select({ state, name, ...props }: ControlProps & ComponentProps<'select'>) {
  return <S.Select name={name} aria-invalid={hasFieldError(state, name)} {...props} />
}

export function Checkbox({ label, ...props }: { label: string } & ComponentProps<'input'>) {
  return (
    <S.CheckboxLabel>
      <input type='checkbox' {...props} />
      {label}
    </S.CheckboxLabel>
  )
}

export function FormError({ state }: { state: FormState }) {
  if (!state.problem) return null
  return <S.Alert role='alert'>{problemMessage(state.problem.code)}</S.Alert>
}

export function SubmitButton({ children = messages.action.save }: { children?: React.ReactNode }) {
  const isPending = useContext(PendingContext)
  return (
    <Button type='submit' variant='primary' disabled={isPending}>
      {isPending ? messages.action.saving : children}
    </Button>
  )
}
