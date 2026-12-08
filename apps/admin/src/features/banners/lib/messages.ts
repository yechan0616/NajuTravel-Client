export const bannerMessages = {
  title: '배너',
  description: '앱 홈에 가로로 넘겨 보는 배너예요. 노출 기간이 지나면 자동으로 빠져요.',
  newTitle: '새 배너',
  editTitle: '배너 수정',
  always: '항상',
  columns: ['순서', '이미지', '제목', '노출 기간', '공개', ''],
  field: {
    title: '제목',
    titleHint: '이미지를 볼 수 없을 때 읽히는 대체 텍스트로도 쓰여요.',
    linkUrl: '링크',
    linkUrlHint: '선택. https:// 로 시작하는 주소만 쓸 수 있어요.',
    startsOn: '노출 시작일',
    endsOn: '노출 종료일',
    periodHint: '비워 두면 기간 제한이 없어요.',
    isVisible: '앱에 공개',
  },
} as const
