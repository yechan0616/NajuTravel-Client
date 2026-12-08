import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'

import { configureApiAuth } from 'shared/api/client'
import { queryClient } from 'shared/api/query-client'
import { env } from 'shared/lib/env'

import { clearSession, loadSession, saveSession, type Session } from '../../lib/session-store'

type SessionContextValue = {
  session: Session | null
  isReady: boolean
  startSession: (session: Session) => Promise<void>
  endSession: () => Promise<void>
}

const SessionContext = createContext<SessionContextValue | null>(null)

const DEV_SESSION_LIFETIME_MS = 86_400_000

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [isReady, setIsReady] = useState(false)
  const tokenRef = useRef<string | null>(null)

  const endSession = useCallback(async () => {
    tokenRef.current = null
    setSession(null)
    queryClient.clear()
    await clearSession()
  }, [])

  const startSession = useCallback(async (next: Session) => {
    tokenRef.current = next.token
    setSession(next)
    await saveSession(next)
  }, [])

  useEffect(() => {
    configureApiAuth({ getToken: () => tokenRef.current, onUnauthorized: () => void endSession() })
  }, [endSession])

  useEffect(() => {
    loadSession().then((stored) => {
      const devToken = env.devSessionToken
      const initial =
        stored ??
        (devToken
          ? {
              token: devToken,
              expiresAt: new Date(Date.now() + DEV_SESSION_LIFETIME_MS).toISOString(),
            }
          : null)
      tokenRef.current = initial?.token ?? null
      setSession(initial)
      setIsReady(true)
    })
  }, [])

  const value = useMemo(
    () => ({ session, isReady, startSession, endSession }),
    [session, isReady, startSession, endSession],
  )
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession() {
  const value = useContext(SessionContext)
  if (!value) throw new Error('useSession must be used inside SessionProvider')
  return value
}
