import { Text } from 'shared/ui/Text/text.index'

import { authMessages } from '../../lib/messages'
import { AppleSignInButton } from '../AppleSignInButton/apple-sign-in-button.index'

import * as S from './sign-in-screen.styled'

export function SignInScreen() {
  return (
    <S.Wrapper edges={['top', 'bottom', 'left', 'right']}>
      <S.Intro>
        <S.Logo>
          <Text variant='title2' tone='brand'>
            NAJU
          </Text>
        </S.Logo>
        <Text variant='display'>
          {authMessages.titleLead}
          <Text variant='display' tone='teal'>
            {authMessages.titleAccent}
          </Text>
        </Text>
        <Text variant='title2' weight='regular'>
          <Text variant='title2' tone='gold'>
            {authMessages.subtitleAccent}
          </Text>
          {authMessages.subtitleTail}
        </Text>
      </S.Intro>
      <AppleSignInButton />
    </S.Wrapper>
  )
}
