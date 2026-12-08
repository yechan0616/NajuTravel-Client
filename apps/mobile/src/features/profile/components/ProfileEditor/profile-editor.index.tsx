import * as ImagePicker from 'expo-image-picker'
import { useState } from 'react'

import { ApiError } from 'shared/api/client'
import { problemMessage } from 'shared/lib/messages'
import { Avatar } from 'shared/ui/Avatar/avatar.index'
import { Button } from 'shared/ui/Button/button.index'
import { Failure, Loading } from 'shared/ui/StateView/state-view.index'
import { Text } from 'shared/ui/Text/text.index'

import { useChangeProfileImage, useMe, useRename } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'

import * as S from './profile-editor.styled'

const IMAGE_QUALITY = 0.8

const errorText = (error: Error | null) =>
  error ? problemMessage(error instanceof ApiError ? error.code : 'INTERNAL_ERROR') : null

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

  const handleSave = () => {
    if (draft === null) return
    rename.mutate(draft, { onSuccess: () => setDraft(null) })
  }

  const message = errorText(rename.error) ?? errorText(changeImage.error)

  return (
    <S.Wrapper>
      <S.Row>
        <S.AvatarButton
          onPress={handlePickImage}
          disabled={changeImage.isPending}
          accessibilityRole='button'
          accessibilityLabel={profileMessages.changePhoto}
        >
          <Avatar url={me.data.profileImage?.url} size='lg' />
          <Text variant='caption' tone='brand'>
            {profileMessages.changePhoto}
          </Text>
        </S.AvatarButton>
        <S.Info>
          {draft === null ? (
            <>
              <Text variant='title3'>{me.data.nickname}</Text>
              {me.data.email && (
                <Text variant='caption' tone='tertiary'>
                  {me.data.email}
                </Text>
              )}
              <S.Link onPress={() => setDraft(me.data.nickname)} accessibilityRole='button'>
                <Text variant='callout' tone='brand'>
                  {profileMessages.editNickname}
                </Text>
              </S.Link>
            </>
          ) : (
            <>
              <S.Input
                value={draft}
                onChangeText={setDraft}
                maxLength={20}
                placeholder={profileMessages.nicknamePlaceholder}
                autoFocus
                returnKeyType='done'
                onSubmitEditing={handleSave}
                accessibilityLabel={profileMessages.editNickname}
              />
              <S.Actions>
                <Button
                  label={profileMessages.save}
                  onPress={handleSave}
                  isLoading={rename.isPending}
                />
                <Button
                  label={profileMessages.cancel}
                  variant='secondary'
                  onPress={() => setDraft(null)}
                />
              </S.Actions>
            </>
          )}
        </S.Info>
      </S.Row>
      {message && (
        <Text variant='callout' tone='danger' accessibilityRole='alert'>
          {message}
        </Text>
      )}
    </S.Wrapper>
  )
}
