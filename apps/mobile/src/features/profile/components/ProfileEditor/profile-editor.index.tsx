import * as ImagePicker from 'expo-image-picker'
import { useState } from 'react'

import { ApiError } from 'shared/api/client'
import { problemMessage } from 'shared/lib/messages'
import { Avatar } from 'shared/ui/Avatar/avatar.index'
import { ListSection } from 'shared/ui/List/list.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useChangeProfileImage, useMe, useRename } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'

import * as S from './profile-editor.styled'

const IMAGE_QUALITY = 0.8
const NICKNAME_MAX = 20

const errorText = (error: Error | null) =>
  error ? problemMessage(error instanceof ApiError ? error.code : 'INTERNAL_ERROR') : null

// Contacts-style header plus an always-editable name field that saves when editing ends.
export function ProfileEditor() {
  const me = useMe()
  const rename = useRename()
  const changeImage = useChangeProfileImage()
  const [draft, setDraft] = useState<string | null>(null)

  if (me.isPending) return <Loading />
  if (me.isError) return <Failure error={me.error} onRetry={() => me.refetch()} />

  const handlePickImage = async () => {
    const picked = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: IMAGE_QUALITY,
    })
    const asset = picked.canceled ? null : picked.assets[0]
    if (asset) changeImage.mutate(asset)
  }

  const handleEndEditing = () => {
    const nickname = draft?.trim()
    if (!nickname || nickname === me.data.nickname) {
      setDraft(null)
      return
    }
    rename.mutate(nickname, { onSuccess: () => setDraft(null) })
  }

  const message = errorText(rename.error) ?? errorText(changeImage.error)

  return (
    <>
      <S.Header>
        <S.AvatarButton
          onPress={handlePickImage}
          disabled={changeImage.isPending}
          accessibilityRole='button'
          accessibilityLabel={profileMessages.changePhoto}
        >
          <Avatar url={me.data.profileImage?.url} size='xl' />
          <Text variant='subheadline' tone='brand'>
            {profileMessages.changePhoto}
          </Text>
        </S.AvatarButton>
        <S.Name>
          <Text variant='title2' isCentered>
            {me.data.nickname}
          </Text>
          {me.data.email && (
            <Text variant='subheadline' tone='secondary' isCentered>
              {me.data.email}
            </Text>
          )}
        </S.Name>
      </S.Header>

      <ListSection header={profileMessages.nickname} footer={message ?? undefined}>
        <S.Field>
          <S.Input
            value={draft ?? me.data.nickname}
            onChangeText={setDraft}
            onEndEditing={handleEndEditing}
            maxLength={NICKNAME_MAX}
            placeholder={profileMessages.nicknamePlaceholder}
            returnKeyType='done'
            clearButtonMode='while-editing'
            editable={!rename.isPending}
            accessibilityLabel={profileMessages.editNickname}
          />
        </S.Field>
      </ListSection>
    </>
  )
}
