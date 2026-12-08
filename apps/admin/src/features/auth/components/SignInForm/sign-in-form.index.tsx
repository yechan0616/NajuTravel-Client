'use client'

import { useActionState } from 'react'

import { initialFormState } from 'shared/lib/form'
import { Field, Form, FormError, Input, SubmitButton } from 'shared/ui/Form/form.index'

import { signInAction } from '../../actions'
import { authMessages } from '../../lib/messages'

import * as S from './sign-in-form.styled'

export function SignInForm({ next }: { next: string }) {
  const [state, action, isPending] = useActionState(signInAction, initialFormState)

  return (
    <S.Wrapper>
      <S.Title>{authMessages.title}</S.Title>
      <Form action={action} isPending={isPending}>
        <input type='hidden' name='next' value={next} />
        <Field label={authMessages.email}>
          <Input
            state={state}
            name='email'
            type='email'
            autoComplete='username'
            required
            maxLength={320}
          />
        </Field>
        <Field label={authMessages.password}>
          <Input
            state={state}
            name='password'
            type='password'
            autoComplete='current-password'
            required
            maxLength={128}
          />
        </Field>
        <FormError state={state} />
        <SubmitButton>{authMessages.submit}</SubmitButton>
      </Form>
    </S.Wrapper>
  )
}
