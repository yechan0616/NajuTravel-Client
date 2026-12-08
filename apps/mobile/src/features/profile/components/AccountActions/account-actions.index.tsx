import { Alert } from 'react-native'

import { messages } from 'shared/lib/messages'
import { Button } from 'shared/ui/Button/button.index'

import { useDeleteAccount } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'

import * as S from './account-actions.styled'

type AccountActionsProps = {
  onSignOut: () => void
  isSigningOut: boolean
  onAccountDeleted: () => void
}

export function AccountActions({ onSignOut, isSigningOut, onAccountDeleted }: AccountActionsProps) {
  const deleteAccount = useDeleteAccount()

  const handleDelete = () => {
    Alert.alert(profileMessages.deleteTitle, profileMessages.deleteBody, [
      { text: messages.common.cancel, style: 'cancel' },
      {
        text: profileMessages.deleteConfirm,
        style: 'destructive',
        onPress: () =>
          deleteAccount.mutate(undefined, {
            onSuccess: onAccountDeleted,
            onError: () => Alert.alert(profileMessages.deleteFailed),
          }),
      },
    ])
  }

  return (
    <S.Wrapper>
      <Button
        label={profileMessages.signOut}
        variant='danger'
        onPress={onSignOut}
        isLoading={isSigningOut}
        isFull
      />
      <S.DeleteLink
        onPress={handleDelete}
        disabled={deleteAccount.isPending}
        accessibilityRole='button'
      >
        <S.DeleteLabel>{profileMessages.deleteAccount}</S.DeleteLabel>
      </S.DeleteLink>
    </S.Wrapper>
  )
}
