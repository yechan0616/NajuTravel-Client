import { Avatar } from 'shared/ui/Avatar/avatar.index'
import { Text } from 'shared/ui/Text/text.index'

import { useMe } from '../../api/profile-queries'

import * as S from './profile-greeting.styled'

export function ProfileGreeting() {
  const { data: me } = useMe()

  return (
    <S.Wrapper>
      <Avatar url={me?.profileImage?.url} size='sm' />
      <Text variant='title2'>{me?.nickname ?? ' '}</Text>
    </S.Wrapper>
  )
}
