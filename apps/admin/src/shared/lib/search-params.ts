export const pageParam = (value: string | undefined) => {
  const page = Number(value)
  return Number.isInteger(page) && page >= 0 ? page : 0
}

export const withParams = (path: string, params: Record<string, string | number | undefined>) => {
  const search = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') search.set(key, String(value))
  })
  const query = search.toString()
  return query ? `${path}?${query}` : path
}
