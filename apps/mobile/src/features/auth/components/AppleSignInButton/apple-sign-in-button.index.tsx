import { useTheme } from '@emotion/react'
import * as AppleAuthentication from 'expo-apple-authentication'
import { useEffect, useState } from 'react'
import { useColorScheme } from 'react-native'

import { ApiError } from 'shared/api/client'
import { problemMessage } from 'shared/lib/messages'
import { Text } from 'shared/ui/Text/text.index'

import { isCanceled, useAppleSignIn } from '../../api/use-apple-sign-in'
import { authMessages } from '../../lib/messages'

import * as S from './apple-sign-in-button.styled'

export function AppleSignInButton() {
  const theme = useTheme()
  const scheme = useColorScheme()
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null)
  const signIn = useAppleSignIn()

  useEffect(() => {
    AppleAuthentication.isAvailableAsync().then(setIsAvailable)
  }, [])

  if (isAvailable === null) return null
  if (!isAvailable) return <Text tone='secondary'>{authMessages.appleOnly}</Text>

  const error = signIn.error && !isCanceled(signIn.error) ? signIn.error : null

  return (
    <S.Wrapper>
      <S.AppleButton
        buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
        buttonStyle={
          scheme === 'dark'
            ? AppleAuthentication.AppleAuthenticationButtonStyle.WHITE
            : AppleAuthentication.AppleAuthenticationButtonStyle.BLACK
        }
        cornerRadius={theme.size.button / 2}
        onPress={() => signIn.mutate()}
      />
      {error && (
        <Text tone='danger' variant='callout' accessibilityRole='alert'>
          {problemMessage(error instanceof ApiError ? error.code : 'INTERNAL_ERROR')}
        </Text>
      )}
    </S.Wrapper>
  )
}
