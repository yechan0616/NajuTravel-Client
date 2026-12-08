'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

import type { AdminSession } from '@naju/api-types'

import { apiFetch } from 'shared/lib/api/client'
import { SESSION_COOKIE } from 'shared/lib/api/session'
import { env } from 'shared/lib/env'
import { text, type FormState } from 'shared/lib/form'

const DEFAULT_PAGE = '/events'

// Only same-origin paths; "//host" and "/\host" would leave the site.
const safeNext = (value: string) =>
  value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/\\')
    ? value
    : DEFAULT_PAGE

export async function signInAction(_: FormState, form: FormData): Promise<FormState> {
  const result = await apiFetch<AdminSession>('/api/v1/admin/auth/sign-in', {
    method: 'POST',
    body: { email: text(form, 'email'), password: String(form.get('password') ?? '') },
    redirectOnUnauthorized: false,
  })
  if (!result.ok) return { problem: result.problem }

  ;(await cookies()).set(SESSION_COOKIE, result.data.token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: env.isProduction,
    path: '/',
    expires: new Date(result.data.expiresAt),
  })
  redirect(safeNext(text(form, 'next')))
}

export async function signOutAction() {
  await apiFetch('/api/v1/admin/auth/sign-out', { method: 'POST', redirectOnUnauthorized: false })
  ;(await cookies()).delete(SESSION_COOKIE)
  redirect('/sign-in')
}
