'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import type { SaveEventRequest } from '@naju/api-types'

import { apiFetch } from 'shared/lib/api/client'
import { resolveImageId } from 'shared/lib/api/upload'
import { checked, optionalText, revision, text, type FormState } from 'shared/lib/form'

const LIST = '/events'

export async function saveEventAction(
  id: string | null,
  _: FormState,
  form: FormData,
): Promise<FormState> {
  const image = await resolveImageId(form)
  if (!image.ok) return { problem: image.problem }

  const body: SaveEventRequest = {
    title: text(form, 'title'),
    description: text(form, 'description'),
    location: optionalText(form, 'location'),
    startsOn: text(form, 'startsOn'),
    endsOn: text(form, 'endsOn'),
    imageId: image.data,
    isVisible: checked(form, 'isVisible'),
    revision: revision(form),
  }
  const result = id
    ? await apiFetch(`/api/v1/admin/events/${encodeURIComponent(id)}`, { method: 'PUT', body })
    : await apiFetch('/api/v1/admin/events', { method: 'POST', body })
  if (!result.ok) return { problem: result.problem }

  revalidatePath(LIST)
  redirect(LIST)
}

export async function deleteEventAction(id: string): Promise<FormState> {
  const result = await apiFetch(`/api/v1/admin/events/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  })
  if (!result.ok) return { problem: result.problem }

  revalidatePath(LIST)
  redirect(LIST)
}
