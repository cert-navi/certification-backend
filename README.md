# Certification Navigator Backend

자격증 네비 서비스의 MVP 백엔드입니다. NestJS, Prisma, PostgreSQL 기반으로 인증, 자격증 목록/상세, 북마크, 알림, 프로필, 추천 로드맵 저장 API를 제공합니다.

## 스택

- NestJS
- TypeScript
- PostgreSQL
- Prisma
- JWT auth
- pnpm 8.15.9

## 환경 변수

`.env.example`을 참고해 `.env`를 만듭니다.

```powershell
Copy-Item .env.example .env
```

MVP DB 연동 기준 예시:

```env
DATABASE_URL="postgresql://postgres:1111@localhost:5432/certification_navigator?schema=public"
PORT=4000
CERTIFICATION_DATA_SOURCE=prisma
DEV_CURRENT_USER_ID=demo-user
DEV_AUTH_BYPASS=false
JWT_SECRET="replace-with-a-local-dev-secret"
JWT_EXPIRES_IN=1d
```

개발 편의상 인증 우회를 쓰려면 `DEV_AUTH_BYPASS=true`로 바꿀 수 있습니다. 단, 실제 로그인 흐름 QA는 `false` 기준으로 확인합니다.

## 로컬 실행 순서

PostgreSQL에 `certification_navigator` 데이터베이스가 준비되어 있어야 합니다.

```powershell
corepack prepare pnpm@8.15.9 --activate
corepack pnpm install
corepack pnpm prisma:generate
corepack pnpm prisma:migrate
corepack pnpm seed
corepack pnpm start:dev
```

기본 서버 주소는 `http://localhost:4000`이고 API prefix는 `/api/v1`입니다.

## 검증 명령

```powershell
corepack pnpm build
```

주요 확인 API:

```text
GET  /api/v1/health
POST /api/v1/auth/register
POST /api/v1/auth/login
GET  /api/v1/auth/me
GET  /api/v1/certifications
GET  /api/v1/certifications/electrical-engineer
GET  /api/v1/users/me/bookmarks
GET  /api/v1/users/me/alerts
GET  /api/v1/users/me/profile
GET  /api/v1/users/me/roadmaps
```

`users/me/*` API는 `Authorization: Bearer <accessToken>` 헤더가 필요합니다. `DEV_AUTH_BYPASS=false`에서 토큰 없이 호출하면 401이 정상입니다.

## 테스트 계정

`corepack pnpm seed` 후 아래 계정으로 로그인할 수 있습니다.

```text
이메일: demo@certnavi.kr
비밀번호: demo1234!
```

회원가입 API 또는 FE `/register`로 새 계정을 만들어도 됩니다.

## 응답 규칙

- 목록: `{ items, page, pageSize, total }`
- 단건/생성/수정/삭제: `{ item }`

## MVP 시연용 데이터

seed는 자격증, demo user, 북마크, 알림, 프로필, 로드맵 샘플을 생성합니다. `CERTIFICATION_DATA_SOURCE=prisma`일 때 certifications API는 PostgreSQL/Prisma 데이터를 사용합니다.
