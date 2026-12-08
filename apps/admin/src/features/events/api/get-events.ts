import 'server-only'

import type { AdminEvent, AdminEventPage } from '@naju/api-types'

import { apiFetch, orThrow } from 'shared/lib/api/client'

type EventQuery = {
  from?: string
  to?: string
  page: number
}

const PAGE_SIZE = 20

export async function getEvents({ from, to, page }: EventQuery) {
  return orThrow(
    await apiFetch<AdminEventPage>('/api/v1/admin/events', {
      query: { from, to, page, size: PAGE_SIZE },
    }),
  )
}

export async function getEvent(id: string) {
  return orThrow(await apiFetch<AdminEvent>(`/api/v1/admin/events/${encodeURIComponent(id)}`))
}
