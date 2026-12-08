'use client'

import { useActionState } from 'react'

import type { AdminBanner } from '@naju/api-types'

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
} from 'shared/ui/Form/form.index'
import { ImageField } from 'shared/ui/ImageField/image-field.index'

import { saveBannerAction } from '../../actions'
import { bannerMessages } from '../../lib/messages'

export function BannerForm({ banner }: { banner?: AdminBanner }) {
  const [state, action, isPending] = useActionState(
    saveBannerAction.bind(null, banner?.id ?? null),
    initialFormState,
  )
  const field = bannerMessages.field

  return (
    <Form action={action} isPending={isPending}>
      {banner && <input type='hidden' name='revision' value={banner.revision} />}
      <Field label={field.title} hint={field.titleHint} isInvalid={hasFieldError(state, 'title')}>
        <Input state={state} name='title' defaultValue={banner?.title} required maxLength={60} />
      </Field>
      <ImageField current={banner?.image} isRequired />
      <Field
        label={field.linkUrl}
        hint={field.linkUrlHint}
        isInvalid={hasFieldError(state, 'linkUrl')}
      >
        <Input
          state={state}
          name='linkUrl'
          type='url'
          pattern='https://.+'
          defaultValue={banner?.linkUrl ?? ''}
          maxLength={500}
        />
      </Field>
      <FormRow>
        <Field
          label={field.startsOn}
          hint={field.periodHint}
          isInvalid={hasFieldError(state, 'startsOn')}
        >
          <Input state={state} name='startsOn' type='date' defaultValue={banner?.startsOn ?? ''} />
        </Field>
        <Field label={field.endsOn} isInvalid={hasFieldError(state, 'endsOn')}>
          <Input state={state} name='endsOn' type='date' defaultValue={banner?.endsOn ?? ''} />
        </Field>
      </FormRow>
      <Checkbox
        name='isVisible'
        label={field.isVisible}
        defaultChecked={banner?.isVisible ?? true}
      />
      <FormError state={state} />
      <FormActions>
        <SubmitButton />
        <ButtonLink href='/banners'>{messages.action.cancel}</ButtonLink>
      </FormActions>
    </Form>
  )
}
