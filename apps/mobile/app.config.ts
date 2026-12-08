import type { ExpoConfig } from 'expo/config'

const config: ExpoConfig = {
  name: '나주',
  slug: 'naju-travel',
  scheme: 'naju',
  version: '0.1.0',
  orientation: 'portrait',
  userInterfaceStyle: 'automatic',
  ios: {
    bundleIdentifier: 'app.yechan.naju',
    usesAppleSignIn: true,
  },
  android: {
    package: 'app.yechan.naju',
  },
  plugins: ['expo-router', 'expo-status-bar', 'expo-splash-screen'],
  experiments: {
    typedRoutes: true,
  },
}

export default config
