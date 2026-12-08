import styled from '@emotion/native'

export const Header = styled.View(({ theme }) => ({
  alignItems: 'center',
  gap: theme.space[3],
  paddingHorizontal: theme.space[5],
  paddingTop: theme.space[2],
  paddingBottom: theme.space[6],
}))

export const AvatarButton = styled.Pressable(({ theme }) => ({
  alignItems: 'center',
  gap: theme.space[2],
}))

export const Name = styled.View(({ theme }) => ({
  alignItems: 'center',
  gap: theme.space[1],
}))

export const Field = styled.View(({ theme }) => ({
  minHeight: theme.size.row + theme.space[2],
  justifyContent: 'center',
  paddingHorizontal: theme.space[4],
}))

export const Input = styled.TextInput(({ theme }) => ({
  paddingVertical: theme.space[3],
  fontSize: theme.font.size.body,
  color: theme.color.text.primary,
}))
