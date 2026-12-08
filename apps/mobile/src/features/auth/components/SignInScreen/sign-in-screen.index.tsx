import { useTheme } from '@emotion/react'

import { Icon } from 'shared/ui/Icon/icon.index'
import { Text } from 'shared/ui/Text/text.index'

import { authMessages } from '../../lib/messages'
import { AppleSignInButton } from '../AppleSignInButton/apple-sign-in-button.index'

import * as S from './sign-in-screen.styled'

const APP_ICON_SYMBOL = 44

export function SignInScreen() {
  const theme = useTheme()

  return (
    <S.Wrapper edges={['top', 'bottom', 'left', 'right']}>
      <S.Intro>
        <S.AppIcon>
          <Icon name='seal.fill' size={APP_ICON_SYMBOL} color={theme.color.text.inverse} />
        </S.AppIcon>
        <Text variant='largeTitle' isCentered accessibilityRole='header'>
          {authMessages.title}
        </Text>
        <Text variant='body' tone='secondary' isCentered>
          {authMessages.subtitle}
        </Text>
      </S.Intro>
      <S.Bottom>
        <AppleSignInButton />
      </S.Bottom>
    </S.Wrapper>
  )
}
