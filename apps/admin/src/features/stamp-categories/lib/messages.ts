export const stampCategoryMessages = {
  title: '스탬프 카테고리',
  description: '앱의 스탬프 탭에 보이는 카드예요. 위에서부터 이 순서로 보여요.',
  newTitle: '새 카테고리',
  editTitle: '카테고리 수정',
  columns: ['순서', '제목', 'slug', '스탬프', ''],
  field: {
    slug: 'slug',
    slugHint: '영문 소문자, 숫자, 하이픈만 (예: history, market)',
    title: '제목',
    description: '설명',
  },
} as const
