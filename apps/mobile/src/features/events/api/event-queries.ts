import { useQuery } from '@tanstack/react-query'

import type { Event } from '@naju/api-types'

import { apiFetch } from 'shared/api/client'

export const eventKeys = {
  range: (from: string, to: string) => ['events', from, to] as const,
}

export function useEvents(from: string, to: string) {
  return useQuery({
    queryKey: eventKeys.range(from, to),
    queryFn: () => apiFetch<Event[]>('/api/v1/public/events', { query: { from, to } }),
  })
}
