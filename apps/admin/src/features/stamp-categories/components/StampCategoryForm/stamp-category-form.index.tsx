'use client'

import { useActionState } from 'react'

import type { AdminStampCategory } from '@naju/api-types'

import { hasFieldError, initialFormState } from 'shared/lib/form'
import { messages } from 'shared/lib/messages'
import { ButtonLink } from 'shared/ui/Button/button.index'
import {
  Field,
  Form,
  FormActions,
  FormError,
  Input,
  SubmitButton,
  TextArea,
} from 'shared/ui/Form/form.index'

import { saveStampCategoryAction } from '../../actions'
import { stampCategoryMessages } from '../../lib/messages'

const SLUG_PATTERN = '[a-z0-9]+(-[a-z0-9]+)*'

export function StampCategoryForm({ category }: { category?: AdminStampCategory }) {
  const [state, action, isPending] = useActionState(
    saveStampCategoryAction.bind(null, category?.id ?? null),
    initialFormState,
  )
  const field = stampCategoryMessages.field

  return (
    <Form action={action} isPending={isPending}>
      {category && <input type='hidden' name='revision' value={category.revision} />}
      <Field label={field.slug} hint={field.slugHint} isInvalid={hasFieldError(state, 'slug')}>
        <Input
          state={state}
          name='slug'
          defaultValue={category?.slug}
          required
          maxLength={40}
          pattern={SLUG_PATTERN}
        />
      </Field>
      <Field label={field.title} isInvalid={hasFieldError(state, 'title')}>
        <Input state={state} name='title' defaultValue={category?.title} required maxLength={60} />
      </Field>
      <Field label={field.description} isInvalid={hasFieldError(state, 'description')}>
        <TextArea
          state={state}
          name='description'
          defaultValue={category?.description}
          maxLength={500}
        />
      </Field>
      <FormError state={state} />
      <FormActions>
        <SubmitButton />
        <ButtonLink href='/stamp-categories'>{messages.action.cancel}</ButtonLink>
      </FormActions>
    </Form>
  )
}
