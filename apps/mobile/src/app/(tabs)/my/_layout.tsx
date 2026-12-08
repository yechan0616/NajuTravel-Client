import { Stack } from 'expo-router'

import { profileMessages } from 'features/profile'
import { useGlassStackOptions } from 'shared/lib/navigation'

export default function MyLayout() {
  const options = useGlassStackOptions()

  return (
    <Stack screenOptions={options}>
      <Stack.Screen name='index' options={{ title: profileMessages.title }} />
    </Stack>
  )
}
