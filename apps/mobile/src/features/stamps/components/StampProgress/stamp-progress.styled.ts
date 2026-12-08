import styled from '@emotion/native'

export const Link = styled.Pressable(({ theme }) => ({
  paddingVertical: theme.space[1],
}))

export const Card = styled.View(({ theme }) => ({
  gap: theme.space[3],
  padding: theme.space[4],
  borderRadius: theme.radius.group,
  backgroundColor: theme.color.bg.elevated,
}))

export const Count = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'baseline',
  gap: theme.space[1],
}))

export const Track = styled.View(({ theme }) => ({
  height: theme.size.progress,
  overflow: 'hidden',
  borderRadius: theme.radius.full,
  backgroundColor: theme.color.fill.subtle,
}))

export const Fill = styled.View<{ $ratio: number }>(({ theme, $ratio }) => ({
  width: `${Math.round($ratio * 100)}%`,
  height: '100%',
  borderRadius: theme.radius.full,
  backgroundColor: theme.color.brand.primary,
}))
