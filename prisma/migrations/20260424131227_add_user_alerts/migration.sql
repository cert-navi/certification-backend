-- CreateEnum
CREATE TYPE "AlertType" AS ENUM ('APPLICATION_OPEN', 'APPLICATION_CLOSE', 'EXAM_DATE', 'RESULT_ANNOUNCEMENT');

-- CreateEnum
CREATE TYPE "AlertChannel" AS ENUM ('WEB', 'EMAIL');

-- CreateEnum
CREATE TYPE "LeadTimeUnit" AS ENUM ('MINUTE', 'HOUR', 'DAY');

-- CreateTable
CREATE TABLE "UserAlert" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "alertType" "AlertType" NOT NULL,
    "channel" "AlertChannel" NOT NULL,
    "leadTimeValue" INTEGER NOT NULL,
    "leadTimeUnit" "LeadTimeUnit" NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "UserAlert_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "UserAlert_userId_idx" ON "UserAlert"("userId");

-- CreateIndex
CREATE INDEX "UserAlert_certificationId_idx" ON "UserAlert"("certificationId");

-- AddForeignKey
ALTER TABLE "UserAlert" ADD CONSTRAINT "UserAlert_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserAlert" ADD CONSTRAINT "UserAlert_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;
