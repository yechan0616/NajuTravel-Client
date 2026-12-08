import type { Problem } from '@naju/api-types'

export type FormState = {
  problem: Problem | null
}

export const initialFormState: FormState = { problem: null }

export const text = (form: FormData, name: string) => {
  const value = form.get(name)
  return typeof value === 'string' ? value.trim() : ''
}

export const optionalText = (form: FormData, name: string) => text(form, name) || null

export const optionalNumber = (form: FormData, name: string) => {
  const value = text(form, name)
  if (!value) return null
  const number = Number(value)
  return Number.isFinite(number) ? number : null
}

export const checked = (form: FormData, name: string) => form.get(name) === 'on'

export const revision = (form: FormData) => optionalNumber(form, 'revision')

export const hasFieldError = (state: FormState, field: string) =>
  state.problem?.errors?.some((error) => error.field === field) ?? false
