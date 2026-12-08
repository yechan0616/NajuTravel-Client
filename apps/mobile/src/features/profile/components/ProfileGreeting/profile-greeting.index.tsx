import { useRouter } from 'expo-router'

import { formatLongDate, today } from 'shared/lib/date'
import { Avatar } from 'shared/ui/Avatar/avatar.index'
import { LargeTitle } from 'shared/ui/LargeTitle/large-title.index'

import { useMe } from '../../api/profile-queries'
import { profileMessages } from '../../lib/messages'

import * as S from './profile-greeting.styled'

// Today's date over the traveller's name, with the avatar as a shortcut to the profile tab.
export function ProfileGreeting() {
  const router = useRouter()
  const { data: me } = useMe()

  return (
    <LargeTitle
      eyebrow={formatLongDate(today())}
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
