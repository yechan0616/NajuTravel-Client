import 'server-only'

import type { AdminStampCategory } from '@naju/api-types'

import { apiFetch, orThrow } from 'shared/lib/api/client'

export async function getStampCategories() {
  return orThrow(await apiFetch<AdminStampCategory[]>('/api/v1/admin/stamp-categories'))
}

export async function getStampCategory(id: string) {
  return orThrow(
    await apiFetch<AdminStampCategory>(`/api/v1/admin/stamp-categories/${encodeURIComponent(id)}`),
  )
}
