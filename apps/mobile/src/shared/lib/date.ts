const DAY_MS = 86_400_000
const DAYS_IN_WEEK = 7

const seoulDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Seoul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export type YearMonth = { year: number; month: number }

const pad = (value: number) => String(value).padStart(2, '0')

const toDate = (day: string) => new Date(`${day}T00:00:00Z`)

const toDay = (date: Date) => date.toISOString().slice(0, 10)

export const today = () => seoulDay.format(new Date())

export const addDays = (day: string, amount: number) =>
  toDay(new Date(toDate(day).getTime() + amount * DAY_MS))

export const dayOfMonth = (day: string) => toDate(day).getUTCDate()

export const isBetween = (day: string, from: string, to: string) => day >= from && day <= to

// Monday to Sunday, the way the original home screen counted "this week".
export const weekRange = (day = today()) => {
  const mondayOffset = (toDate(day).getUTCDay() + DAYS_IN_WEEK - 1) % DAYS_IN_WEEK
  const from = addDays(day, -mondayOffset)
  return { from, to: addDays(from, DAYS_IN_WEEK - 1) }
}

export const yearMonthOf = (day = today()): YearMonth => {
  const date = toDate(day)
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 }
}

export const shiftMonth = ({ year, month }: YearMonth, amount: number): YearMonth => {
  const date = new Date(Date.UTC(year, month - 1 + amount, 1))
  return { year: date.getUTCFullYear(), month: date.getUTCMonth() + 1 }
}

export const monthRange = ({ year, month }: YearMonth) => {
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
  return { from: `${year}-${pad(month)}-01`, to: `${year}-${pad(month)}-${pad(lastDay)}` }
}

// Sunday-first weeks; days outside the month are null.
export const monthWeeks = (yearMonth: YearMonth): (string | null)[][] => {
  const { from, to } = monthRange(yearMonth)
  const leading = toDate(from).getUTCDay()
  const days: (string | null)[] = Array.from({ length: leading }, () => null)
  for (let day = from; day <= to; day = addDays(day, 1)) days.push(day)
  while (days.length % DAYS_IN_WEEK !== 0) days.push(null)
  return Array.from({ length: days.length / DAYS_IN_WEEK }, (_, week) =>
    days.slice(week * DAYS_IN_WEEK, (week + 1) * DAYS_IN_WEEK),
  )
}

const shortDate = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'UTC',
  month: 'long',
  day: 'numeric',
})

export const formatShortDate = (day: string) => shortDate.format(toDate(day))

const longDay = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'UTC',
  month: 'long',
  day: 'numeric',
  weekday: 'long',
})

export const formatLongDate = (day: string) => longDay.format(toDate(day))

export const weekdayOf = (day: string) => toDate(day).getUTCDay()
