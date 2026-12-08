import 'server-only'

import type { Administrator } from '@naju/api-types'

import { apiFetch, orThrow } from 'shared/lib/api/client'

export async function getMe() {
  return orThrow(await apiFetch<Administrator>('/api/v1/admin/me'))
}
