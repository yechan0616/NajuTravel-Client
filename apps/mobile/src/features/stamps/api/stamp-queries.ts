import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type {
  CollectStampRequest,
  CollectedStamp,
  MyStamp,
  Stamp,
  StampCategory,
  StampSummary,
} from '@naju/api-types'

import { apiFetch } from 'shared/api/client'

export const stampKeys = {
  categories: ['stamp-categories'] as const,
  list: (category?: string) => ['stamps', category ?? 'all'] as const,
  mine: ['me', 'stamps'] as const,
}

export function useStampCategories() {
  return useQuery({
    queryKey: stampKeys.categories,
    queryFn: () => apiFetch<StampCategory[]>('/api/v1/public/stamp-categories'),
  })
}

export function useStamps(category?: string) {
  return useQuery({
    queryKey: stampKeys.list(category),
    queryFn: () => apiFetch<Stamp[]>('/api/v1/public/stamps', { query: { category } }),
  })
}

export function useMyStamps() {
  return useQuery({
    queryKey: stampKeys.mine,
    queryFn: () => apiFetch<MyStamp[]>('/api/v1/me/stamps'),
  })
}

export function useStampSummary() {
  return useQuery({
    queryKey: [...stampKeys.mine, 'summary'],
    queryFn: () => apiFetch<StampSummary>('/api/v1/me/stamps/summary'),
  })
}

export function useCollectStamp() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (code: string) => {
      const body: CollectStampRequest = { code }
      return apiFetch<CollectedStamp>('/api/v1/me/stamps', { method: 'POST', body })
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: stampKeys.mine }),
  })
}
