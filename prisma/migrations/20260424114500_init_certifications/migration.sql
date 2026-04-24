-- CreateEnum
CREATE TYPE "QualificationType" AS ENUM ('national_technical', 'national_professional', 'private', 'accredited_private');

-- CreateEnum
CREATE TYPE "DifficultyLevel" AS ENUM ('introductory', 'intermediate', 'advanced');

-- CreateEnum
CREATE TYPE "SourceFreshness" AS ENUM ('live', 'batch', 'cached');

-- CreateEnum
CREATE TYPE "ScheduleStatus" AS ENUM ('scheduled', 'application_open', 'closed', 'completed', 'postponed', 'canceled');

-- CreateEnum
CREATE TYPE "ExternalLinkType" AS ENUM ('official_apply', 'official_detail', 'help', 'institution');

-- CreateTable
CREATE TABLE "Certification" (
    "id" TEXT NOT NULL,
    "canonicalCode" TEXT,
    "qualificationType" "QualificationType" NOT NULL,
    "qualificationTypeLabel" TEXT NOT NULL,
    "fieldCode" TEXT,
    "fieldName" TEXT,
    "nameKo" TEXT NOT NULL,
    "issuerName" TEXT,
    "difficulty" "DifficultyLevel" NOT NULL DEFAULT 'intermediate',
    "difficultyLabel" TEXT,
    "description" TEXT,
    "passingCriteria" TEXT,
    "officialApplyUrl" TEXT,
    "officialDetailUrl" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastSyncedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Certification_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CertificationSchedule" (
    "id" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "roundLabel" TEXT NOT NULL,
    "applicationStartAt" TIMESTAMP(3),
    "applicationEndAt" TIMESTAMP(3),
    "examStartAt" TIMESTAMP(3),
    "resultAnnounceAt" TIMESTAMP(3),
    "status" "ScheduleStatus" NOT NULL DEFAULT 'scheduled',
    "statusLabel" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CertificationSchedule_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CertificationSubject" (
    "id" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CertificationSubject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CertificationRequirement" (
    "id" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CertificationRequirement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CertificationFee" (
    "id" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "amount" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'KRW',
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CertificationFee_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CertificationSource" (
    "id" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "sourceCode" TEXT NOT NULL,
    "sourceName" TEXT NOT NULL,
    "freshness" "SourceFreshness" NOT NULL DEFAULT 'batch',

    CONSTRAINT "CertificationSource_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CertificationExternalLink" (
    "id" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "type" "ExternalLinkType" NOT NULL,
    "url" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CertificationExternalLink_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CertificationRecommendationHint" (
    "id" TEXT NOT NULL,
    "certificationId" TEXT NOT NULL,
    "label" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "CertificationRecommendationHint_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Certification_canonicalCode_key" ON "Certification"("canonicalCode");

-- CreateIndex
CREATE INDEX "CertificationSchedule_certificationId_idx" ON "CertificationSchedule"("certificationId");

-- CreateIndex
CREATE INDEX "CertificationSubject_certificationId_idx" ON "CertificationSubject"("certificationId");

-- CreateIndex
CREATE INDEX "CertificationRequirement_certificationId_idx" ON "CertificationRequirement"("certificationId");

-- CreateIndex
CREATE INDEX "CertificationFee_certificationId_idx" ON "CertificationFee"("certificationId");

-- CreateIndex
CREATE INDEX "CertificationSource_certificationId_idx" ON "CertificationSource"("certificationId");

-- CreateIndex
CREATE INDEX "CertificationExternalLink_certificationId_idx" ON "CertificationExternalLink"("certificationId");

-- CreateIndex
CREATE INDEX "CertificationRecommendationHint_certificationId_idx" ON "CertificationRecommendationHint"("certificationId");

-- AddForeignKey
ALTER TABLE "CertificationSchedule" ADD CONSTRAINT "CertificationSchedule_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CertificationSubject" ADD CONSTRAINT "CertificationSubject_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CertificationRequirement" ADD CONSTRAINT "CertificationRequirement_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CertificationFee" ADD CONSTRAINT "CertificationFee_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CertificationSource" ADD CONSTRAINT "CertificationSource_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CertificationExternalLink" ADD CONSTRAINT "CertificationExternalLink_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CertificationRecommendationHint" ADD CONSTRAINT "CertificationRecommendationHint_certificationId_fkey" FOREIGN KEY ("certificationId") REFERENCES "Certification"("id") ON DELETE CASCADE ON UPDATE CASCADE;
