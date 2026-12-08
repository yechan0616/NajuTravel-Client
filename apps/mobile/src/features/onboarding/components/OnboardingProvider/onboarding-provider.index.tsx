import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

import { loadHasSeenOnboarding, saveHasSeenOnboarding } from '../../lib/onboarding-store'

type OnboardingContextValue = {
  hasSeen: boolean
  isReady: boolean
  complete: () => Promise<void>
}

const OnboardingContext = createContext<OnboardingContextValue | null>(null)

export function OnboardingProvider({ children }: { children: React.ReactNode }) {
  const [hasSeen, setHasSeen] = useState(false)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    loadHasSeenOnboarding().then((seen) => {
      setHasSeen(seen)
      setIsReady(true)
    })
  }, [])

  const complete = useCallback(async () => {
    setHasSeen(true)
    await saveHasSeenOnboarding()
  }, [])

  const value = useMemo(() => ({ hasSeen, isReady, complete }), [hasSeen, isReady, complete])
  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
}

export function useOnboarding() {
  const value = useContext(OnboardingContext)
  if (!value) throw new Error('useOnboarding must be used inside OnboardingProvider')
  return value
}
