import styled from '@emotion/native'

export const Wrapper = styled.View<{ $isWide: boolean }>(({ $isWide }) => ({
  flexDirection: $isWide ? 'row' : 'column',
  alignItems: 'flex-start',
}))

export const Pane = styled.View({
  flex: 1,
  alignSelf: 'stretch',
})

export const Card = styled.View(({ theme }) => ({
  gap: theme.space[1],
  marginHorizontal: theme.space[4],
  marginBottom: theme.space[6],
  padding: theme.space[3],
  borderRadius: theme.radius.group,
  backgroundColor: theme.color.bg.elevated,
}))

export const MonthHeader = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingLeft: theme.space[2],
  marginBottom: theme.space[1],
}))

export const MonthButtons = styled.View({
  flexDirection: 'row',
})

export const IconButton = styled.Pressable(({ theme }) => ({
  width: theme.size.touch,
  height: theme.size.touch,
  alignItems: 'center',
  justifyContent: 'center',
}))

export const Week = styled.View({
  flexDirection: 'row',
})

export const Cell = styled.View(({ theme }) => ({
  flex: 1,
  alignItems: 'center',
  gap: theme.space[0.5],
  paddingBottom: theme.space[1],
}))

export const Day = styled.Pressable<{ $isSelected: boolean }>(({ theme, $isSelected }) => ({
  width: theme.size.calendarDay,
  height: theme.size.calendarDay,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: theme.radius.full,
  backgroundColor: $isSelected ? theme.color.brand.primary : 'transparent',
}))

export const Dot = styled.View<{ $isVisible: boolean }>(({ theme, $isVisible }) => ({
  width: theme.space[1],
  height: theme.space[1],
  borderRadius: theme.radius.full,
  backgroundColor: $isVisible ? theme.color.text.tertiary : 'transparent',
}))
