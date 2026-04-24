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

## 현재 포함 범위

- `/api/v1/health`
- `/api/v1/certifications`
- `/api/v1/certifications/:id`
- fixture 기반 목록/상세 응답
- Prisma를 나중에 붙이기 쉬운 모듈 구조

## 응답 규칙

- 목록: `{ items, page, pageSize, total }`
- 단건: `{ item }`

## 다음 단계

1. Prisma Client 연결
2. PostgreSQL 스키마 마이그레이션 반영
3. 인증/인가 추가
4. 북마크/알림/추천/Admin 모듈 확장
