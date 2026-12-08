export const onboardingMessages = {
  slides: [
    '나주의 모든 일정을\n한눈에!',
    '나주의 맛집,\n여기 다 있어요!',
    '스탬프 찍고,\n추억을 남겨요!',
  ],
  next: '계속하기',
  start: '시작하기',
  page: (page: number, total: number) => `${total}장 중 ${page}장`,
} as const
