import * as SecureStore from 'expo-secure-store'

const KEY = 'naju.onboarding'
const SEEN = 'seen'

export const loadHasSeenOnboarding = async () => (await SecureStore.getItemAsync(KEY)) === SEEN

export const saveHasSeenOnboarding = () => SecureStore.setItemAsync(KEY, SEEN)
