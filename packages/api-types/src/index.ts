import type { components } from './schema'

type Schemas = components['schemas']

export type Asset = Schemas['AssetResponse']

export type Event = Schemas['EventResponse']
export type StampCategory = Schemas['StampCategoryResponse']
export type Stamp = Schemas['StampResponse']
export type MyStamp = Schemas['MyStampResponse']
export type CollectedStamp = Schemas['CollectedStampResponse']
export type StampSummary = Schemas['StampSummaryResponse']
export type Banner = Schemas['BannerResponse']
export type User = Schemas['UserResponse']
export type UserSession = Schemas['UserSessionResponse']

export type AppleSignInRequest = Schemas['AppleSignInRequest']
export type CollectStampRequest = Schemas['CollectStampRequest']
export type UpdateMeRequest = Schemas['UpdateMeRequest']

export type AdminEvent = Schemas['AdminEventResponse']
export type AdminEventPage = Schemas['PageResponseAdminEventResponse']
export type AdminStampCategory = Schemas['AdminStampCategoryResponse']
export type AdminStamp = Schemas['AdminStampResponse']
export type AdminStampPage = Schemas['PageResponseAdminStampResponse']
export type AdminBanner = Schemas['AdminBannerResponse']
export type Administrator = Schemas['AdministratorResponse']
export type AdminSession = Schemas['AdminSessionResponse']

export type SaveEventRequest = Schemas['SaveEventRequest']
export type SaveStampCategoryRequest = Schemas['SaveStampCategoryRequest']
export type SaveStampRequest = Schemas['SaveStampRequest']
export type StampOrderRequest = Schemas['StampOrderRequest']
export type SaveBannerRequest = Schemas['SaveBannerRequest']
export type ReorderRequest = Schemas['ReorderRequest']
export type AdminSignInRequest = Schemas['AdminSignInRequest']

export type Problem = {
  type?: string
  title?: string
  status: number
  detail?: string
  instance?: string
  code: string
  timestamp?: string
  errors?: { field: string; reason: string }[]
}

export type { components, paths } from './schema'
