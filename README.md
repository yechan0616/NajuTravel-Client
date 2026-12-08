# NajuTravel-client

나주 여행 앱(행사 일정, QR 스탬프 투어)의 클라이언트입니다. 서버는 [NajuTravel-server](https://github.com/yechan0616/NajuTravel-server)에 있습니다.

| 앱            | 내용                     |
| ------------- | ------------------------ |
| `apps/mobile` | Expo 앱 (Expo Go로 실행) |
| `apps/admin`  | 관리자 웹 (Next.js)      |

## 실행

pnpm만 쓰면 됩니다. Node는 pnpm이 맞는 버전을 받아 씁니다.

```bash
pnpm install
pnpm dev                              # admin(:3000) + Expo Metro
pnpm --filter @naju/mobile start      # 앱만
```

서버가 `http://localhost:8080`에 떠 있어야 합니다. 각 앱의 `.env.example`을 `.env.local`로 복사해서 쓰세요.
