import { useRouter } from 'expo-router'

import { Avatar } from 'shared/ui/Avatar/avatar.index'
import { LargeTitle } from 'shared/ui/LargeTitle/large-title.index'

import { useMe } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'

import * as S from './profile-greeting.styled'

// The traveller's name as the large title; the avatar is a shortcut to the profile tab.
export function ProfileGreeting() {
  const router = useRouter()
  const { data: me } = useMe()

  return (
    <LargeTitle
      title={me?.nickname ?? ' '}
      trailing={
        <S.AvatarButton
          onPress={() => router.navigate('/my')}
          accessibilityRole='button'
          accessibilityLabel={profileMessages.title}
        >
          <Avatar url={me?.profileImage?.url} size='md' />
        </S.AvatarButton>
      }
    />
  )
}
