import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

import type { UpdateMeRequest, User } from '@naju/api-types'

import { apiFetch } from 'shared/api/client'

export const profileKeys = {
  me: ['me', 'profile'] as const,
}

export type PickedImage = {
  uri: string
  mimeType?: string | null
  fileName?: string | null
}

export function useMe() {
  return useQuery({
    queryKey: profileKeys.me,
    queryFn: () => apiFetch<User>('/api/v1/me'),
  })
}

export function useRename() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (nickname: string) => {
      const body: UpdateMeRequest = { nickname }
      return apiFetch<User>('/api/v1/me', { method: 'PATCH', body })
    },
    onSuccess: (user) => queryClient.setQueryData(profileKeys.me, user),
  })
}

export function useChangeProfileImage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (image: PickedImage) => {
      const form = new FormData()
      // React Native's FormData takes a { uri, name, type } descriptor instead of a Blob.
      form.append('file', {
        uri: image.uri,
        name: image.fileName ?? 'profile.jpg',
        type: image.mimeType ?? 'image/jpeg',
      } as unknown as Blob)
      return apiFetch<User>('/api/v1/me/profile-image', { method: 'PUT', form })
    },
    onSuccess: (user) => queryClient.setQueryData(profileKeys.me, user),
  })
}

export function useDeleteAccount() {
  return useMutation({
    mutationFn: () => apiFetch<void>('/api/v1/me', { method: 'DELETE' }),
  })
}
