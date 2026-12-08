export const messages = {
  tabs: {
    home: '홈',
    calendar: '캘린더',
    stamps: '스탬프',
    my: '마이',
  },
  common: {
    retry: '다시 시도',
    loadFailed: '불러오지 못했어요.',
    cancel: '취소',
    confirm: '확인',
    close: '닫기',
  },
  problem: {
    NETWORK_ERROR: '서버에 연결할 수 없어요. 네트워크를 확인해 주세요.',
    INTERNAL_ERROR: '문제가 생겼어요. 잠시 후 다시 시도해 주세요.',
    INVALID_INPUT: '입력값을 확인해 주세요.',
    USER_NICKNAME_INVALID: '닉네임은 1~20자로 입력해 주세요.',
    ASSET_TOO_LARGE: '사진은 10MB까지 올릴 수 있어요.',
    ASSET_TYPE_NOT_ALLOWED: 'JPEG, PNG, WebP 사진만 올릴 수 있어요.',
    AUTH_APPLE_TOKEN_INVALID: '애플 로그인에 실패했어요. 다시 시도해 주세요.',
    AUTH_PROVIDER_UNAVAILABLE: '애플 로그인 서버에 연결할 수 없어요. 잠시 후 다시 시도해 주세요.',
    STAMP_NOT_FOUND: '등록되지 않은 QR이에요.',
  } as Record<string, string>,
} as const

const FALLBACK_PROBLEM = '문제가 생겼어요. 잠시 후 다시 시도해 주세요.'

export const problemMessage = (code: string) => messages.problem[code] ?? FALLBACK_PROBLEM
