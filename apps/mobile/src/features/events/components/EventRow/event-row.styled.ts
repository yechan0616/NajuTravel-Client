import styled from '@emotion/native'

export const Row = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'flex-start',
  gap: theme.space[3],
}))

export const Day = styled.View(({ theme }) => ({
  width: theme.size.calendarDay,
  height: theme.size.calendarDay,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: theme.radius.full,
  borderWidth: 1,
  borderColor: theme.color.text.faint,
  backgroundColor: theme.color.bg.subtle,
}))

export const Body = styled.View(({ theme }) => ({
  flex: 1,
  minHeight: theme.size.calendarDay,
  justifyContent: 'center',
  gap: theme.space[1],
}))
