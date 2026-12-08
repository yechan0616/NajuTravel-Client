import { ActivityIndicator } from 'react-native'

import { ApiError } from 'shared/api/client'
import { messages, problemMessage } from 'shared/lib/messages'

import { Button } from '../Button/button.index'
import { Text } from '../Text/text.index'

import * as S from './state-view.styled'

export function Loading() {
  return (
    <S.Wrapper>
      <ActivityIndicator />
    </S.Wrapper>
  )
}

export function Empty({ message }: { message: string }) {
  return (
    <S.Wrapper>
      <Text tone='tertiary' isCentered>
        {message}
      </Text>
    </S.Wrapper>
  )
}

export function Failure({ error, onRetry }: { error: Error; onRetry: () => void }) {
  const message =
    error instanceof ApiError ? problemMessage(error.code) : messages.common.loadFailed
  return (
    <S.Wrapper>
      <Text tone='secondary' isCentered>
        {message}
      </Text>
      <Button label={messages.common.retry} variant='secondary' onPress={onRetry} />
    </S.Wrapper>
  )
}
