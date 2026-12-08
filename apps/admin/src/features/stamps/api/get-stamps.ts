import 'server-only'

import type { AdminStamp, AdminStampPage } from '@naju/api-types'

import { apiFetch, orThrow } from 'shared/lib/api/client'

import { qrPng } from '../lib/qr'

type StampQuery = {
  categoryId?: string
  page: number
}

const PAGE_SIZE = 20
const CATEGORY_PAGE_SIZE = 100

export async function getStamps({ categoryId, page }: StampQuery) {
  return orThrow(
    await apiFetch<AdminStampPage>('/api/v1/admin/stamps', {
      query: { categoryId, page, size: categoryId ? CATEGORY_PAGE_SIZE : PAGE_SIZE },
    }),
  )
}

export async function getStamp(id: string) {
  return orThrow(await apiFetch<AdminStamp>(`/api/v1/admin/stamps/${encodeURIComponent(id)}`))
}

export async function getStampQrPng(id: string) {
  const stamp = await getStamp(id)
  return { stamp, png: await qrPng(stamp.qrCode) }
}
