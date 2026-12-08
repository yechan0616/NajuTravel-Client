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
  plugins: [
    'expo-router',
    'expo-status-bar',
    'expo-splash-screen',
    'expo-secure-store',
    'expo-apple-authentication',
    ['expo-camera', { cameraPermission: '스탬프 QR을 찍으려면 카메라 권한이 필요해요.' }],
    ['expo-image-picker', { photosPermission: '프로필 사진을 고르려면 사진 권한이 필요해요.' }],
  ],
  experiments: {
    typedRoutes: true,
  },
}

export default config
