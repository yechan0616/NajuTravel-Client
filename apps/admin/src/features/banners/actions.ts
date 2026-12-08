'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import type { SaveBannerRequest } from '@naju/api-types'

import { apiFetch } from 'shared/lib/api/client'
import { resolveImageId } from 'shared/lib/api/upload'
import { checked, optionalText, revision, text, type FormState } from 'shared/lib/form'
import { moved, type MoveDirection } from 'shared/lib/order'

const LIST = '/banners'
const API = '/api/v1/admin/banners'

export async function saveBannerAction(
  id: string | null,
  _: FormState,
  form: FormData,
): Promise<FormState> {
  const image = await resolveImageId(form)
  if (!image.ok) return { problem: image.problem }
  if (!image.data) {
    return {
      problem: {
        status: 400,
        code: 'INVALID_INPUT',
        errors: [{ field: 'imageId', reason: 'required' }],
      },
    }
  }

  const body: SaveBannerRequest = {
    title: text(form, 'title'),
    imageId: image.data,
    linkUrl: optionalText(form, 'linkUrl'),
    isVisible: checked(form, 'isVisible'),
    startsOn: optionalText(form, 'startsOn'),
    endsOn: optionalText(form, 'endsOn'),
    revision: revision(form),
  }
  const result = id
    ? await apiFetch(`${API}/${encodeURIComponent(id)}`, { method: 'PUT', body })
    : await apiFetch(API, { method: 'POST', body })
  if (!result.ok) return { problem: result.problem }

  revalidatePath(LIST)
  redirect(LIST)
}

export async function deleteBannerAction(id: string): Promise<FormState> {
  const result = await apiFetch(`${API}/${encodeURIComponent(id)}`, { method: 'DELETE' })
  if (!result.ok) return { problem: result.problem }

  revalidatePath(LIST)
  redirect(LIST)
}

export async function moveBannerAction(ids: string[], index: number, direction: MoveDirection) {
  const next = moved(ids, index, direction)
  if (!next) return
  const result = await apiFetch(`${API}/order`, { method: 'PUT', body: { ids: next } })
  if (!result.ok) throw new Error(`Reorder failed: ${result.problem.code}`)
  revalidatePath(LIST)
}
