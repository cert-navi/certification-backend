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
CORS_ORIGINS=http://localhost:3000
CERTIFICATION_DATA_SOURCE=prisma
DEV_CURRENT_USER_ID=demo-user
DEV_AUTH_BYPASS=false
JWT_SECRET="replace-with-a-local-dev-secret"
JWT_EXPIRES_IN=1d
```

개발 편의상 인증 우회를 쓰려면 `DEV_AUTH_BYPASS=true`로 바꿀 수 있습니다. 단, 실제 로그인 흐름 QA는 `false` 기준으로 확인합니다.

## 로컬 실행 순서

PostgreSQL에 `certification_navigator` 데이터베이스가 준비되어 있어야 합니다.

데이터베이스가 없다면 먼저 생성합니다.

```powershell
createdb certification_navigator
```

`createdb`를 사용할 수 없는 환경이면 pgAdmin, DBeaver, Docker PostgreSQL 콘솔 등에서 `certification_navigator` 데이터베이스를 생성한 뒤 `DATABASE_URL`을 맞춥니다.

```powershell
corepack prepare pnpm@8.15.9 --activate
corepack pnpm install
corepack pnpm prisma:generate
corepack pnpm prisma:migrate
corepack pnpm seed
corepack pnpm start:dev
```

기본 서버 주소는 `http://localhost:4000`이고 API prefix는 `/api/v1`입니다.

포트 4000이 이미 사용 중이면 기존 BE dev 서버를 종료하거나 실행 중인 프로세스를 확인합니다.

```powershell
netstat -ano | Select-String ':4000'
```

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

## 자주 발생하는 문제

### pnpm install 문제

npm과 pnpm을 섞지 않습니다. `package-lock.json`이 생겼다면 삭제하고 pnpm을 다시 준비합니다.

```powershell
corepack prepare pnpm@8.15.9 --activate
corepack pnpm install
```

### Prisma generate 파일 잠김

Windows에서 BE dev 서버가 켜진 상태로 `prisma generate`를 실행하면 Prisma Client 파일이 잠길 수 있습니다. 먼저 BE dev 서버를 종료한 뒤 다시 실행합니다.

```powershell
corepack pnpm prisma:generate
```

### migrate/seed 전제

`DATABASE_URL`의 DB가 실제로 존재해야 합니다. migration 후 seed를 실행하면 demo 계정과 MVP 샘플 데이터가 준비됩니다.

### 4000 포트 충돌

```powershell
netstat -ano | Select-String ':4000'
```

필요하면 해당 프로세스를 종료하거나 `.env`의 `PORT`를 변경합니다. FE의 `NEXT_PUBLIC_API_BASE_URL`도 같은 포트로 맞춰야 합니다.

## 배포 준비 환경변수

BE 배포 환경에는 아래 값이 필요합니다.

```env
DATABASE_URL="postgresql://..."
CORS_ORIGINS=https://your-frontend-domain.example.com
JWT_SECRET="production-secret"
JWT_EXPIRES_IN=1d
CERTIFICATION_DATA_SOURCE=prisma
DEV_AUTH_BYPASS=false
DEV_CURRENT_USER_ID=demo-user
```

배포 환경에서는 `DEV_AUTH_BYPASS=false`를 사용하고, 실제 `JWT_SECRET`은 저장소에 커밋하지 않습니다.

Render staging 배포 절차는 `docs/staging-deploy.md`를 참고합니다.

## 배포 전 체크리스트

- `package-lock.json` 없이 `pnpm-lock.yaml`만 유지
- `node_modules`, `dist`, `.env` 커밋 금지
- 실제 비밀번호나 운영 `JWT_SECRET` 커밋 금지
- `corepack pnpm prisma:generate` 통과
- `corepack pnpm prisma:migrate` 통과
- `corepack pnpm seed` 통과
- `corepack pnpm build` 통과
