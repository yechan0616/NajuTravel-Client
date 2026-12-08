import 'server-only'

import type { Asset } from '@naju/api-types'

import { apiFetch, type ApiResult } from './client'

export async function uploadImage(file: File): Promise<ApiResult<Asset>> {
  const form = new FormData()
  form.set('file', file)
  return apiFetch<Asset>('/api/v1/admin/assets', { method: 'POST', form })
}

// Keeps the current image unless a new file is chosen or removal is ticked.
export async function resolveImageId(form: FormData): Promise<ApiResult<string | null>> {
  const file = form.get('image')
  if (file instanceof File && file.size > 0) {
    const uploaded = await uploadImage(file)
    return uploaded.ok ? { ok: true, data: uploaded.data.id } : uploaded
  }
  if (form.get('removeImage') === 'on') return { ok: true, data: null }
  const current = form.get('imageId')
  return { ok: true, data: typeof current === 'string' && current ? current : null }
}
