'use client'

import { useActionState } from 'react'

import type { AdminStamp } from '@naju/api-types'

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
  Select,
  SubmitButton,
  TextArea,
} from 'shared/ui/Form/form.index'
import { ImageField } from 'shared/ui/ImageField/image-field.index'

import { saveStampAction } from '../../actions'
import { stampMessages } from '../../lib/messages'

type StampFormProps = {
  stamp?: AdminStamp
  categories: { id: string; title: string }[]
  defaultCategoryId?: string
}

export function StampForm({ stamp, categories, defaultCategoryId }: StampFormProps) {
  const [state, action, isPending] = useActionState(
    saveStampAction.bind(null, stamp?.id ?? null),
    initialFormState,
  )
  const field = stampMessages.field

  return (
    <Form action={action} isPending={isPending}>
      {stamp && <input type='hidden' name='revision' value={stamp.revision} />}
      <Field label={field.categoryId} isInvalid={hasFieldError(state, 'categoryId')}>
        <Select
          state={state}
          name='categoryId'
          defaultValue={stamp?.categoryId ?? defaultCategoryId}
          required
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </Select>
      </Field>
      <Field label={field.name} isInvalid={hasFieldError(state, 'name')}>
        <Input state={state} name='name' defaultValue={stamp?.name} required maxLength={60} />
      </Field>
      <Field label={field.address} isInvalid={hasFieldError(state, 'address')}>
        <Input
          state={state}
          name='address'
          defaultValue={stamp?.address}
          required
          maxLength={200}
        />
      </Field>
      <Field label={field.description} isInvalid={hasFieldError(state, 'description')}>
        <TextArea
          state={state}
          name='description'
          defaultValue={stamp?.description}
          maxLength={1000}
        />
      </Field>
      <FormRow>
        <Field
          label={field.latitude}
          hint={field.locationHint}
          isInvalid={hasFieldError(state, 'latitude')}
        >
          <Input
            state={state}
            name='latitude'
            type='number'
            step='0.000001'
            min={-90}
            max={90}
            defaultValue={stamp?.latitude ?? ''}
          />
        </Field>
        <Field label={field.longitude} isInvalid={hasFieldError(state, 'longitude')}>
          <Input
            state={state}
            name='longitude'
            type='number'
            step='0.000001'
            min={-180}
            max={180}
            defaultValue={stamp?.longitude ?? ''}
          />
        </Field>
      </FormRow>
      <ImageField current={stamp?.image} />
      <Checkbox
        name='isVisible'
        label={field.isVisible}
        defaultChecked={stamp?.isVisible ?? true}
      />
      <FormError state={state} />
      <FormActions>
        <SubmitButton />
        <ButtonLink href='/stamps'>{messages.action.cancel}</ButtonLink>
      </FormActions>
    </Form>
  )
}
