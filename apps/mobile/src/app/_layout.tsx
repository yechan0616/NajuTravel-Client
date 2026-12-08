import { useTheme } from '@emotion/react'
import { QueryClientProvider } from '@tanstack/react-query'
import { SplashScreen, Stack } from 'expo-router'
import { StatusBar } from 'expo-status-bar'
import { useEffect } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'

import { SessionProvider, useSession } from 'features/auth'
import { OnboardingProvider, useOnboarding } from 'features/onboarding'
import { queryClient } from 'shared/api/query-client'
import { ThemeProvider } from 'shared/theme/theme-provider'

void SplashScreen.preventAutoHideAsync()

function RootStack() {
  const theme = useTheme()
  const { session, isReady } = useSession()
  const onboarding = useOnboarding()
  const isLoaded = isReady && onboarding.isReady
  const isSignedIn = session !== null

  useEffect(() => {
    if (isLoaded) void SplashScreen.hideAsync()
  }, [isLoaded])

  if (!isLoaded) return null

  return (
    <Stack
      screenOptions={{ headerShown: false, contentStyle: { backgroundColor: theme.color.bg.base } }}
    >
      <Stack.Protected guard={!isSignedIn && !onboarding.hasSeen}>
        <Stack.Screen name='onboarding' />
      </Stack.Protected>
      <Stack.Protected guard={!isSignedIn && onboarding.hasSeen}>
        <Stack.Screen name='sign-in' />
      </Stack.Protected>
      <Stack.Protected guard={isSignedIn}>
        <Stack.Screen name='(tabs)' />
        <Stack.Screen name='scan' options={{ presentation: 'fullScreenModal' }} />
      </Stack.Protected>
    </Stack>
  )
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <SessionProvider>
            <OnboardingProvider>
              <StatusBar style='auto' />
              <RootStack />
            </OnboardingProvider>
          </SessionProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  )
}
