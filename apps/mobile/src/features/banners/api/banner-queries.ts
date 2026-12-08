import { useQuery } from '@tanstack/react-query'

import type { Banner } from '@naju/api-types'

import { apiFetch } from 'shared/api/client'

export const bannerKeys = {
  shown: ['banners'] as const,
}

export function useBanners() {
  return useQuery({
    queryKey: bannerKeys.shown,
    queryFn: () => apiFetch<Banner[]>('/api/v1/public/banners'),
  })
}
