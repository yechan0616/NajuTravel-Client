import { Stack } from 'expo-router'

import { stampMessages } from 'features/stamps'
import { useGlassStackOptions } from 'shared/lib/navigation'

export default function StampsLayout() {
  const options = useGlassStackOptions()

  return (
    <Stack screenOptions={options}>
      <Stack.Screen name='index' options={{ title: stampMessages.title }} />
      <Stack.Screen name='[category]' options={{ headerLargeTitle: false }} />
    </Stack>
  )
}
