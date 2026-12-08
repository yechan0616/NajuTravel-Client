import { Text } from 'shared/ui/Text/text.index'

import { authMessages } from '../../lib/messages'
import { AppleSignInButton } from '../AppleSignInButton/apple-sign-in-button.index'

import * as S from './sign-in-screen.styled'

// The original NAJU wordmark and two-colour tagline, kept as the brand moment of the app.
export function SignInScreen() {
  return (
    <S.Wrapper edges={['top', 'bottom', 'left', 'right']}>
      <S.Intro>
        <Text variant='headline' tone='brand' weight='bold'>
          {authMessages.brand}
        </Text>
        <S.Tagline>
          <Text variant='largeTitle'>
            {authMessages.titleLead}
            <Text variant='largeTitle' tone='teal'>
              {authMessages.titleAccent}
            </Text>
          </Text>
          <Text variant='title2' weight='regular'>
            <Text variant='title2' weight='regular' tone='gold'>
              {authMessages.subtitleAccent}
            </Text>
            {authMessages.subtitleTail}
          </Text>
        </S.Tagline>
      </S.Intro>
      <AppleSignInButton />
    </S.Wrapper>
  )
}
