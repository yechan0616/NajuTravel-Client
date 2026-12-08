'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import type { SaveStampCategoryRequest } from '@naju/api-types'

import { apiFetch } from 'shared/lib/api/client'
import { revision, text, type FormState } from 'shared/lib/form'
import { moved, type MoveDirection } from 'shared/lib/order'

const LIST = '/stamp-categories'
const API = '/api/v1/admin/stamp-categories'

export async function saveStampCategoryAction(
  id: string | null,
  _: FormState,
  form: FormData,
): Promise<FormState> {
  const body: SaveStampCategoryRequest = {
    slug: text(form, 'slug'),
    title: text(form, 'title'),
    description: text(form, 'description'),
    revision: revision(form),
  }
  const result = id
    ? await apiFetch(`${API}/${encodeURIComponent(id)}`, { method: 'PUT', body })
    : await apiFetch(API, { method: 'POST', body })
  if (!result.ok) return { problem: result.problem }

  revalidatePath(LIST)
  redirect(LIST)
}

export async function deleteStampCategoryAction(id: string): Promise<FormState> {
  const result = await apiFetch(`${API}/${encodeURIComponent(id)}`, { method: 'DELETE' })
  if (!result.ok) return { problem: result.problem }

  revalidatePath(LIST)
  redirect(LIST)
}

export async function moveStampCategoryAction(
  ids: string[],
  index: number,
  direction: MoveDirection,
) {
  const next = moved(ids, index, direction)
  if (!next) return
  const result = await apiFetch(`${API}/order`, { method: 'PUT', body: { ids: next } })
  if (!result.ok) throw new Error(`Reorder failed: ${result.problem.code}`)
  revalidatePath(LIST)
}
