export const stampMessages = {
  title: '스탬프',
  seeAll: '모두 보기',
  ofTotal: (total: number) => `/ ${total}곳`,
  progressNote: (remaining: number) =>
    remaining > 0
      ? `${remaining}곳만 더 가면 나주 스탬프를 모두 모아요.`
      : '나주 스탬프를 모두 모았어요!',
  progressLabel: (collected: number, total: number) => `${total}곳 중 ${collected}곳 모음`,
  remainingTitle: '아직 못 간 곳',
  allCollected: '모든 스탬프를 모았어요!',
  progress: (collected: number, total: number) => `${collected}/${total}`,
  categoryHeader: (collected: number, total: number) => `${total}곳 중 ${collected}곳 모음`,
  categoryEmpty: '여기에 스탬프가 생길 예정이에요!',
  collected: '모음',
  myTitle: '내 스탬프',
  myEmpty: '아직 모은 스탬프가 없어요. 명소의 QR을 찍어 보세요.',
  collectedOn: (date: string) => `${date}에 모음`,
  scan: {
    open: 'QR 스캔',
    guide: '명소에 있는 스탬프 QR을 네모 안에 맞춰 주세요.',
    permissionTitle: '카메라 권한이 필요해요',
    permissionBody: '스탬프 QR을 찍으려면 카메라를 써야 해요.',
    permissionAllow: '카메라 허용',
    permissionSettings: '설정에서 허용하기',
    collecting: '스탬프를 확인하고 있어요…',
    newTitle: '스탬프를 모았어요!',
    againTitle: '이미 모은 스탬프예요',
    invalidTitle: '나주 스탬프 QR이 아니에요',
    failedTitle: '스탬프를 모으지 못했어요',
    again: '다시 찍기',
    done: '닫기',
  },
} as const
