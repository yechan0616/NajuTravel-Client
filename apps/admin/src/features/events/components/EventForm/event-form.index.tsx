'use client'

import { useActionState } from 'react'

import type { AdminEvent } from '@naju/api-types'

import { hasFieldError, initialFormState } from 'shared/lib/form'
import { messages } from 'shared/lib/messages'
import { ButtonLink } from 'shared/ui/Button/button.index'
import {
  Checkbox,
  Field,
  Form,
  FormActions,
  FormError,
  FormRow,
  Input,
  SubmitButton,
  TextArea,
} from 'shared/ui/Form/form.index'
import { ImageField } from 'shared/ui/ImageField/image-field.index'

import { saveEventAction } from '../../actions'
import { eventMessages } from '../../lib/messages'

export function EventForm({ event }: { event?: AdminEvent }) {
  const [state, action, isPending] = useActionState(
    saveEventAction.bind(null, event?.id ?? null),
    initialFormState,
  )
  const field = eventMessages.field

  return (
    <Form action={action} isPending={isPending}>
      {event && <input type='hidden' name='revision' value={event.revision} />}
      <Field label={field.title} isInvalid={hasFieldError(state, 'title')}>
        <Input state={state} name='title' defaultValue={event?.title} required maxLength={100} />
      </Field>
      <FormRow>
        <Field label={field.startsOn} isInvalid={hasFieldError(state, 'startsOn')}>
          <Input
            state={state}
            name='startsOn'
            type='date'
            defaultValue={event?.startsOn}
            required
          />
        </Field>
        <Field label={field.endsOn} isInvalid={hasFieldError(state, 'endsOn')}>
          <Input state={state} name='endsOn' type='date' defaultValue={event?.endsOn} required />
        </Field>
      </FormRow>
      <Field label={field.location} isInvalid={hasFieldError(state, 'location')}>
        <Input state={state} name='location' defaultValue={event?.location ?? ''} maxLength={200} />
      </Field>
      <Field label={field.description} isInvalid={hasFieldError(state, 'description')}>
        <TextArea
          state={state}
          name='description'
          defaultValue={event?.description}
          maxLength={1000}
        />
      </Field>
      <ImageField current={event?.image} />
      <Checkbox
        name='isVisible'
        label={field.isVisible}
        defaultChecked={event?.isVisible ?? true}
      />
      <FormError state={state} />
      <FormActions>
        <SubmitButton />
        <ButtonLink href='/events'>{messages.action.cancel}</ButtonLink>
      </FormActions>
    </Form>
  )
}
