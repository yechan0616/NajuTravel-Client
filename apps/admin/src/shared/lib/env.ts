import 'server-only'

const read = (name: string, value: string | undefined) => {
  if (!value) throw new Error(`Missing environment variable: ${name}`)
  return value
}

export const env = {
  apiUrl: read('API_URL', process.env.API_URL),
  isProduction: process.env.NODE_ENV === 'production',
}
