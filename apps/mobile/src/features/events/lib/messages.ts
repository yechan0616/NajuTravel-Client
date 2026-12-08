export const eventMessages = {
  weekTitle: '이번 주 일정',
  weekEmpty: '이번 주 일정이 없어요.',
  more: '캘린더에서 모두 보기',
  calendarTitle: '캘린더',
  dayEmpty: '이날은 일정이 없어요.',
  previousMonth: '이전 달',
  nextMonth: '다음 달',
  monthTitle: (year: number, month: number) => `${year}년 ${month}월`,
  weekdays: ['일', '월', '화', '수', '목', '금', '토'],
  dayLabel: (day: number, count: number) => (count > 0 ? `${day}일, 일정 ${count}개` : `${day}일`),
} as const
