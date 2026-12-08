const read = (name: string, value: string | undefined) => {
  if (!value) throw new Error(`Missing environment variable: ${name}`)
  return value
}

export const env = {
  apiUrl: read('EXPO_PUBLIC_API_URL', process.env.EXPO_PUBLIC_API_URL),
  devSessionToken: __DEV__ ? process.env.EXPO_PUBLIC_DEV_SESSION_TOKEN : undefined,
}
