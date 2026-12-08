import { Alert } from 'react-native'

import { messages } from 'shared/lib/messages'
import { ListRow, ListSection } from 'shared/ui/List/list.index'

import { useDeleteAccount } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'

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
    <>
      <ListSection>
        <ListRow
          title={profileMessages.signOut}
          tone='danger'
          isCentered
          onPress={isSigningOut ? undefined : onSignOut}
        />
      </ListSection>
      <ListSection footer={profileMessages.deleteFooter}>
        <ListRow
          title={profileMessages.deleteAccount}
          tone='danger'
          isCentered
          onPress={deleteAccount.isPending ? undefined : handleDelete}
        />
      </ListSection>
    </>
  )
}
