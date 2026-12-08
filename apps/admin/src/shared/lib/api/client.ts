import 'server-only'

import { cookies } from 'next/headers'
import { notFound, redirect } from 'next/navigation'

import type { Problem } from '@naju/api-types'

import { env } from 'shared/lib/env'

import { SESSION_COOKIE } from './session'

type Query = Record<string, string | number | boolean | undefined>

type Options = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  query?: Query
  body?: unknown
  form?: FormData
  redirectOnUnauthorized?: boolean
}

export type ApiResult<T> = { ok: true; data: T } | { ok: false; problem: Problem }

const toSearch = (query: Query = {}) => {
  const params = new URLSearchParams()
  Object.entries(query).forEach(([key, value]) => {
    if (value !== undefined && value !== '') params.set(key, String(value))
  })
  const search = params.toString()
  return search ? `?${search}` : ''
}

export async function apiFetch<T>(path: string, options: Options = {}): Promise<ApiResult<T>> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value
  const headers = new Headers({ Accept: 'application/json' })
  if (token) headers.set('Authorization', `Bearer ${token}`)
  if (options.body !== undefined) headers.set('Content-Type', 'application/json')

  const res = await fetch(`${env.apiUrl}${path}${toSearch(options.query)}`, {
    method: options.method ?? 'GET',
    headers,
    body: options.form ?? (options.body === undefined ? undefined : JSON.stringify(options.body)),
    cache: 'no-store',
  })

  if (res.status === 401 && options.redirectOnUnauthorized !== false) redirect('/sign-in')
  if (res.ok) {
    const data = res.status === 204 ? undefined : await res.json()
    return { ok: true, data: data as T }
  }
  const problem = (await res.json().catch(() => null)) as Problem | null
  return { ok: false, problem: problem ?? { status: res.status, code: 'INTERNAL_ERROR' } }
}

export function orThrow<T>(result: ApiResult<T>): T {
  if (result.ok) return result.data
  if (result.problem.status === 404) notFound()
  throw new Error(`API request failed: ${result.problem.code}`)
}
