'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import type { SaveStampRequest } from '@naju/api-types'

import { apiFetch } from 'shared/lib/api/client'
import { resolveImageId } from 'shared/lib/api/upload'
import { checked, optionalNumber, revision, text, type FormState } from 'shared/lib/form'
import { moved, type MoveDirection } from 'shared/lib/order'

const LIST = '/stamps'
const API = '/api/v1/admin/stamps'

export async function saveStampAction(
  id: string | null,
  _: FormState,
  form: FormData,
): Promise<FormState> {
  const image = await resolveImageId(form)
  if (!image.ok) return { problem: image.problem }

  const body: SaveStampRequest = {
    categoryId: text(form, 'categoryId'),
    name: text(form, 'name'),
    address: text(form, 'address'),
    description: text(form, 'description'),
    imageId: image.data,
    latitude: optionalNumber(form, 'latitude'),
    longitude: optionalNumber(form, 'longitude'),
    isVisible: checked(form, 'isVisible'),
    revision: revision(form),
  }
  const result = id
    ? await apiFetch(`${API}/${encodeURIComponent(id)}`, { method: 'PUT', body })
    : await apiFetch(API, { method: 'POST', body })
  if (!result.ok) return { problem: result.problem }

  revalidatePath(LIST)
  redirect(LIST)
}

export async function deleteStampAction(id: string): Promise<FormState> {
  const result = await apiFetch(`${API}/${encodeURIComponent(id)}`, { method: 'DELETE' })
  if (!result.ok) return { problem: result.problem }

  revalidatePath(LIST)
  redirect(LIST)
}

export async function reissueQrCodeAction(id: string): Promise<FormState> {
  const result = await apiFetch(`${API}/${encodeURIComponent(id)}/qr-code`, { method: 'POST' })
  if (!result.ok) return { problem: result.problem }

  revalidatePath(`${LIST}/${id}/qr`)
  return { problem: null }
}

export async function moveStampAction(
  categoryId: string,
  ids: string[],
  index: number,
  direction: MoveDirection,
) {
  const next = moved(ids, index, direction)
  if (!next) return
  const result = await apiFetch(`${API}/order`, { method: 'PUT', body: { categoryId, ids: next } })
  if (!result.ok) throw new Error(`Reorder failed: ${result.problem.code}`)
  revalidatePath(LIST)
}
