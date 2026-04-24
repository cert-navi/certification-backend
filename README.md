# Certification Navigator Backend

자격증 네비 서비스의 1차 MVP 백엔드 골격입니다.

## 스택

- NestJS
- TypeScript
- PostgreSQL
- Prisma
- pnpm

## 시작 방법

```bash
corepack prepare pnpm@8.15.9 --activate
corepack pnpm install
corepack pnpm prisma:generate
corepack pnpm prisma:migrate
corepack pnpm seed
corepack pnpm start:dev
```

기본 서버 주소는 `http://localhost:4000` 입니다.

## 환경 변수

`.env.example`을 참고해 `.env`를 준비합니다. 실제 `JWT_SECRET` 값은 커밋하지 않습니다.

```env
DATABASE_URL="postgresql://postgres:1111@localhost:5432/certification_navigator?schema=public"
PORT=4000
CERTIFICATION_DATA_SOURCE=prisma
DEV_AUTH_BYPASS=true
JWT_SECRET="replace-with-a-local-dev-secret"
JWT_EXPIRES_IN=1d
```

## 현재 포함 범위

- `/api/v1/health`
- `/api/v1/certifications`
- `/api/v1/certifications/:id`
- Prisma 기반 자격증 목록/상세 응답
- 이메일/비밀번호 기반 MVP 인증
- 로그인 사용자 기준 북마크/알림/프로필 API

## 응답 규칙

- 목록: `{ items, page, pageSize, total }`
- 단건: `{ item }`

## 다음 단계

1. Prisma Client 연결
2. PostgreSQL 스키마 마이그레이션 반영
3. 인증/인가 추가
4. 북마크/알림/추천/Admin 모듈 확장
