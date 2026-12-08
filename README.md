# NajuTravel-client

나주 여행 앱의 클라이언트입니다. 행사 일정을 보고, 명소에 있는 QR을 찍어 스탬프를 모읍니다.
[The-Toast-Dev/naju_client](https://github.com/The-Toast-Dev/naju_client)(PWA)를 Expo 앱 + 관리자 웹 + Spring Boot 서버로 다시 만든 개인 프로젝트입니다.

- 서버: [NajuTravel-server](https://github.com/yechan0616/NajuTravel-server)
- 콘텐츠(행사, 스탬프 장소, 배너)는 하드코딩하지 않고 관리자 웹에서 넣습니다.

## 화면

### 앱 (iOS, Expo Go)

| 화면    | 내용                                                            |
| ------- | --------------------------------------------------------------- |
| 홈      | 배너, 명소 사진 선반(안 간 곳 먼저, 모은 곳 배지), 이번 주 일정 |
| 캘린더  | 월 달력(일정 있는 날 점), 선택한 날 일정                        |
| 스탬프  | 카테고리 → 장소 목록, 모은 장소 표시                            |
| QR 스캔 | 탭 바의 별도 탭. 탭이 보일 때만 카메라를 켭니다                 |
| 마이    | 프로필 사진·이름 수정, 내 스탬프, 로그아웃·회원 탈퇴            |

### 관리자 웹 (Next.js)

행사, 스탬프 카테고리, 스탬프(QR 발급·재발급, 인쇄, PNG 내려받기), 배너를 관리합니다.

## 구현하면서 신경 쓴 것

- **iOS 26 Liquid Glass** — 유리 효과는 탭 바·헤더·떠 있는 버튼 같은 컨트롤 층에만 씁니다(Apple HIG). 네이티브 탭(`expo-router/native-tabs`)과 SF Symbols, 큰 제목 헤더를 쓰고, Liquid Glass가 없는 환경에서는 반투명 배경으로 대신합니다.
- **애플 기본 앱 같은 화면** — iOS 시스템 색(라이트/다크)과 Dynamic Type 크기, 인셋 그룹 목록. 장식 아이콘 대신 실제 장소 사진을 앞에 둡니다.
- **적응형 레이아웃** — 기기 종류가 아니라 창 너비(600pt)를 기준으로 홈·캘린더·마이를 2열로 바꿉니다. 접는 폰처럼 실행 중에 너비가 바뀌어도 다시 그립니다.
- **애플 로그인** — 앱이 nonce를 만들어 SHA-256 값만 애플에 넘기고, 서버가 identity token의 서명·iss·aud·exp·nonce를 검증합니다. 세션 토큰은 `expo-secure-store`에만 둡니다.
- **API 타입 공유** — 서버 OpenAPI 명세에서 `@naju/api-types`를 생성해 앱과 관리자 웹이 같이 씁니다. 응답 타입을 손으로 만들지 않습니다.
- **관리자 웹** — Server Actions로 폼을 처리하고 세션은 HttpOnly 쿠키에 둡니다. 서버 오류가 나도 입력한 값이 지워지지 않게 폼을 다룹니다.
- **디자인 토큰** — 색·간격·글자 크기는 `@naju/theme` 한 곳에서 관리하고, 앱(`@emotion/native`)과 웹(`@emotion/styled`)이 같이 씁니다.

## 기술 스택

|             |                                                                                                                     |
| ----------- | ------------------------------------------------------------------------------------------------------------------- |
| 모노레포    | pnpm 10, Turborepo, TypeScript, ESLint, Prettier                                                                    |
| 앱          | Expo SDK 58 (React Native 0.88, React 19.3), Expo Router, TanStack Query 5, Emotion, expo-glass-effect, expo-camera |
| 관리자 웹   | Next.js 16 (App Router, Server Actions), React 19.2, Emotion                                                        |
| 공용 패키지 | `@naju/theme`(디자인 토큰), `@naju/api-types`(OpenAPI 생성 타입)                                                    |

```
apps/
  mobile/   Expo 앱 — app(라우트) / features(도메인별) / shared(공용)
  admin/    관리자 웹 — 같은 구조
packages/
  theme/      디자인 토큰 (라이트·다크)
  api-types/  서버 OpenAPI → TypeScript 타입
```

## 실행

pnpm만 있으면 됩니다. Node는 pnpm이 맞는 버전(`devEngines`)을 받아 씁니다.
서버가 `http://localhost:8080`에 떠 있어야 합니다.

```bash
pnpm install
cp apps/admin/.env.example apps/admin/.env.local
cp apps/mobile/.env.example apps/mobile/.env.local
pnpm dev                              # 관리자 웹(:3000) + Expo Metro
pnpm --filter @naju/mobile start      # 앱만
pnpm lint && pnpm typecheck
```

앱은 iPhone의 Expo Go(또는 시뮬레이터)로 엽니다. 애플 로그인은 iOS에서만 됩니다.
