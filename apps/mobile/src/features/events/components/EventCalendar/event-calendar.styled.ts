import styled from '@emotion/native'

export const Wrapper = styled.View<{ $isWide: boolean }>(({ theme, $isWide }) => ({
  flexDirection: $isWide ? 'row' : 'column',
  alignItems: 'flex-start',
  gap: $isWide ? theme.space[8] : 0,
  padding: theme.space[5],
}))

export const Month = styled.View(({ theme }) => ({
  flex: 1,
  alignSelf: 'stretch',
  gap: theme.space[2],
}))

export const MonthHeader = styled.View(({ theme }) => ({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: theme.space[2],
}))

export const IconButton = styled.Pressable(({ theme }) => ({
  borderRadius: theme.radius.full,
}))

export const IconBox = styled.View(({ theme }) => ({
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
  gap: theme.space[1],
}))

export const Day = styled.Pressable<{ $isSelected: boolean; $isToday: boolean }>(
  ({ theme, $isSelected, $isToday }) => ({
    width: theme.size.touch,
    height: theme.size.touch,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.radius.full,
    borderWidth: $isToday && !$isSelected ? 1 : 0,
    borderColor: theme.color.brand.primary,
    backgroundColor: $isSelected ? theme.color.brand.primary : 'transparent',
  }),
)

export const Dot = styled.View<{ $isVisible: boolean }>(({ theme, $isVisible }) => ({
  width: theme.space[1],
  height: theme.space[1],
  borderRadius: theme.radius.full,
  backgroundColor: $isVisible ? theme.color.accent.pink : 'transparent',
}))

export const DayEvents = styled.View<{ $isWide: boolean }>(({ theme, $isWide }) => ({
  flex: $isWide ? 1 : 0,
  alignSelf: 'stretch',
  gap: theme.space[4],
  marginTop: $isWide ? 0 : theme.space[4],
  paddingTop: $isWide ? theme.space[12] : theme.space[5],
  borderTopWidth: $isWide ? 0 : 1,
  borderTopColor: theme.color.border.subtle,
}))
