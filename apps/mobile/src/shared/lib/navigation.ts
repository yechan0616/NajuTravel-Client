import { useTheme } from '@emotion/react'
import { Platform } from 'react-native'

const IS_IOS = Platform.OS === 'ios'

// On iOS 26 a transparent native header becomes Liquid Glass and the large title collapses into it.
export function useGlassStackOptions() {
  const theme = useTheme()
  return {
    headerTransparent: IS_IOS,
    headerLargeTitle: IS_IOS,
    headerLargeTitleShadowVisible: false,
    headerShadowVisible: false,
    headerTintColor: theme.color.text.primary,
    headerTitleStyle: { color: theme.color.text.primary },
    headerStyle: IS_IOS ? undefined : { backgroundColor: theme.color.bg.grouped },
    headerBackButtonDisplayMode: 'minimal' as const,
    contentStyle: { backgroundColor: theme.color.bg.grouped },
  }
}
