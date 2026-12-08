import { useMutation } from '@tanstack/react-query'
import * as AppleAuthentication from 'expo-apple-authentication'

import type { AppleSignInRequest, UserSession } from '@naju/api-types'

import { apiFetch } from 'shared/api/client'

import { useSession } from '../components/SessionProvider/session-provider.index'
import { createNonce } from '../lib/nonce'

const CANCELED = 'ERR_REQUEST_CANCELED'

export class SignInCanceled extends Error {}

export const isCanceled = (error: unknown) =>
  error instanceof SignInCanceled ||
  (error instanceof Error && 'code' in error && error.code === CANCELED)

async function signInWithApple() {
  const nonce = await createNonce()
  const credential = await AppleAuthentication.signInAsync({
    requestedScopes: [
      AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
      AppleAuthentication.AppleAuthenticationScope.EMAIL,
    ],
    nonce: nonce.hashed,
  })
  if (!credential.identityToken) throw new SignInCanceled()

  const body: AppleSignInRequest = {
    identityToken: credential.identityToken,
    rawNonce: nonce.raw,
    fullName: credential.fullName
      ? { givenName: credential.fullName.givenName, familyName: credential.fullName.familyName }
      : null,
  }
  return apiFetch<UserSession>('/api/v1/auth/apple', { method: 'POST', body })
}

export function useAppleSignIn() {
  const { startSession } = useSession()
  return useMutation({
    mutationFn: signInWithApple,
    onSuccess: (session) => startSession({ token: session.token, expiresAt: session.expiresAt }),
  })
}
