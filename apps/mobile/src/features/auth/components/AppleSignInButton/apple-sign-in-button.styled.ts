import styled from '@emotion/native'
import { AppleAuthenticationButton } from 'expo-apple-authentication'

export const Wrapper = styled.View(({ theme }) => ({
  alignSelf: 'stretch',
  gap: theme.space[3],
}))

export const AppleButton = styled(AppleAuthenticationButton)(({ theme }) => ({
  alignSelf: 'stretch',
  height: theme.size.touch + theme.space[2],
}))
