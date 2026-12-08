import { Stack } from 'expo-router'

import { eventMessages } from 'features/events'
import { useGlassStackOptions } from 'shared/lib/navigation'

export default function CalendarLayout() {
  const options = useGlassStackOptions()

  return (
    <Stack screenOptions={options}>
      <Stack.Screen name='index' options={{ title: eventMessages.calendarTitle }} />
    </Stack>
  )
}
