# Backend Staging Deploy Guide

NestJS 백엔드를 Render에 staging 배포하기 위한 체크리스트입니다.

## Render 서비스 설정

- Service type: Web Service
- Runtime: Node
- Branch: `main`
- Build command:

```bash
corepack prepare pnpm@8.15.9 --activate && corepack pnpm install --frozen-lockfile && corepack pnpm prisma:generate && corepack pnpm build
```

- Start command:

```bash
corepack pnpm prisma:deploy && corepack pnpm start:prod
```

Render에서 DB migration을 별도 job으로 분리할 수 있다면 `corepack pnpm prisma:deploy`는 배포 전 job으로 실행하고, Web Service start command는 `corepack pnpm start:prod`만 사용합니다.

## Staging 환경변수

| Key | Example | Required | Note |
| --- | --- | --- | --- |
| `DATABASE_URL` | `postgresql://...` | Yes | Render PostgreSQL external/internal URL |
| `PORT` | Render 자동 주입 | No | Render가 제공하는 값을 우선 사용 |
| `CORS_ORIGINS` | `https://certification-web-staging.vercel.app` | Yes | 콤마로 여러 origin 허용 가능 |
| `JWT_SECRET` | Render secret value | Yes | 예시값 사용 금지 |
| `JWT_EXPIRES_IN` | `1d` | Yes | MVP 기본값 |
| `CERTIFICATION_DATA_SOURCE` | `prisma` | Yes | staging은 `prisma` 권장 |
| `DEV_AUTH_BYPASS` | `false` | Yes | staging/production은 반드시 false |
| `DEV_CURRENT_USER_ID` | `demo-user` | No | bypass false면 사용되지 않음 |

## DB migrate / seed 절차

1. Render PostgreSQL을 생성합니다.
2. `DATABASE_URL`을 BE Render 서비스에 등록합니다.
3. 첫 배포 또는 schema 변경 배포 시 `corepack pnpm prisma:deploy`를 실행합니다.
4. staging 초기 검증용 데이터가 필요하면 수동으로 `corepack pnpm seed`를 1회 실행합니다.

운영에서는 seed를 자동 실행하지 않는 것을 권장합니다. demo 계정/샘플 데이터가 필요한 staging에서만 수동 seed를 실행하고, production은 별도 운영 데이터 적재 절차를 둡니다.

## 배포 후 API QA

- `GET /api/v1/health`
- `GET /api/v1/certifications`
- `GET /api/v1/certifications/electrical-engineer`
- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- token 포함 `GET /api/v1/users/me/profile`
- token 포함 `GET /api/v1/users/me/bookmarks`
- token 포함 `GET /api/v1/users/me/alerts`
- token 포함 `GET /api/v1/users/me/roadmaps`

## 보안 체크

- `JWT_SECRET`은 Render secret으로만 설정하고 저장소에 커밋하지 않습니다.
- `DEV_AUTH_BYPASS=false`를 유지합니다.
- `CORS_ORIGINS`에는 실제 FE staging/production origin만 등록합니다.
- `DATABASE_URL`은 외부에 노출하지 않습니다.
