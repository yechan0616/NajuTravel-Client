import 'server-only'

import type { AdminBanner } from '@naju/api-types'

import { apiFetch, orThrow } from 'shared/lib/api/client'

export async function getBanners() {
  return orThrow(await apiFetch<AdminBanner[]>('/api/v1/admin/banners'))
}

export async function getBanner(id: string) {
  return orThrow(await apiFetch<AdminBanner>(`/api/v1/admin/banners/${encodeURIComponent(id)}`))
}
