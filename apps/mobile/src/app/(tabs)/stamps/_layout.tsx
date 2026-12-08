import { useTheme } from '@emotion/react'
import { Stack } from 'expo-router'

import { stampMessages } from 'features/stamps'

export default function StampsLayout() {
  const theme = useTheme()

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: theme.color.bg.base },
        headerTintColor: theme.color.text.primary,
        headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal',
        contentStyle: { backgroundColor: theme.color.bg.base },
      }}
    >
      <Stack.Screen name='index' options={{ title: stampMessages.title }} />
    </Stack>
  )
}
