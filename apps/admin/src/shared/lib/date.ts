const SEOUL = 'Asia/Seoul'

const dateFormat = new Intl.DateTimeFormat('ko-KR', {
  timeZone: SEOUL,
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
})

const parseDate = (date: string) => new Date(`${date}T00:00:00+09:00`)

export const formatDate = (date: string) => dateFormat.format(parseDate(date))

export const formatPeriod = (startsOn: string, endsOn: string) =>
  startsOn === endsOn ? formatDate(startsOn) : `${formatDate(startsOn)} ~ ${formatDate(endsOn)}`

const MONTH = /^(\d{4})-(\d{2})$/

export function monthRange(month: string | undefined): { from: string; to: string } | null {
  const match = month ? MONTH.exec(month) : null
  if (!match) return null
  const year = Number(match[1])
  const monthIndex = Number(match[2])
  if (monthIndex < 1 || monthIndex > 12) return null
  const lastDay = new Date(Date.UTC(year, monthIndex, 0)).getUTCDate()
  return { from: `${month}-01`, to: `${month}-${String(lastDay).padStart(2, '0')}` }
}
