import styled from '@emotion/native'

export const Wrapper = styled.View(({ theme }) => ({
  gap: theme.space[3],
}))

export const Row = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  gap: theme.space[4],
}))

export const AvatarButton = styled.Pressable(({ theme }) => ({
  alignItems: 'center',
  gap: theme.space[1],
}))

export const Info = styled.View(({ theme }) => ({
  flex: 1,
  gap: theme.space[1],
}))

export const Link = styled.Pressable(({ theme }) => ({
  alignSelf: 'flex-start',
  minHeight: theme.size.touch,
  justifyContent: 'center',
}))

export const Input = styled.TextInput(({ theme }) => ({
  minHeight: theme.size.touch,
  paddingHorizontal: theme.space[3],
  borderRadius: theme.radius.md,
  borderWidth: 1,
  borderColor: theme.color.border.subtle,
  fontSize: theme.font.size.body,
  color: theme.color.text.primary,
}))

export const Actions = styled.View(({ theme }) => ({
  flexDirection: 'row',
  gap: theme.space[2],
}))
