import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";
import { certificationDetailsFixture } from "../src/fixtures/certifications.fixture";

const prisma = new PrismaClient();
const DEMO_USER_ID = "demo-user";

function parseDate(value?: string) {
  return value ? new Date(value) : null;
}

function parseSyncedAt(value?: string) {
  return value ? new Date(`${value.replace(" ", "T")}:00+09:00`) : null;
}

async function recreateChildren(certificationId: string) {
  await prisma.$transaction([
    prisma.certificationSchedule.deleteMany({ where: { certificationId } }),
    prisma.certificationSubject.deleteMany({ where: { certificationId } }),
    prisma.certificationRequirement.deleteMany({ where: { certificationId } }),
    prisma.certificationFee.deleteMany({ where: { certificationId } }),
    prisma.certificationSource.deleteMany({ where: { certificationId } }),
    prisma.certificationExternalLink.deleteMany({ where: { certificationId } }),
    prisma.certificationRecommendationHint.deleteMany({ where: { certificationId } })
  ]);
}

async function seedCertification() {
  for (const detail of certificationDetailsFixture) {
    await prisma.certification.upsert({
      where: { id: detail.id },
      create: {
        id: detail.id,
        canonicalCode: detail.id,
        qualificationType: detail.qualificationType,
        qualificationTypeLabel: detail.qualificationTypeLabel,
        fieldName: detail.field,
        nameKo: detail.name,
        issuerName: detail.issuer,
        difficulty: detail.difficulty ?? "intermediate",
        difficultyLabel: detail.difficultyLabel,
        description: detail.description,
        passingCriteria: detail.passingCriteria,
        officialApplyUrl: detail.officialApplyUrl,
        officialDetailUrl: detail.officialDetailUrl,
        lastSyncedAt: parseSyncedAt(detail.lastSyncedAt)
      },
      update: {
        canonicalCode: detail.id,
        qualificationType: detail.qualificationType,
        qualificationTypeLabel: detail.qualificationTypeLabel,
        fieldName: detail.field,
        nameKo: detail.name,
        issuerName: detail.issuer,
        difficulty: detail.difficulty ?? "intermediate",
        difficultyLabel: detail.difficultyLabel,
        description: detail.description,
        passingCriteria: detail.passingCriteria,
        officialApplyUrl: detail.officialApplyUrl,
        officialDetailUrl: detail.officialDetailUrl,
        lastSyncedAt: parseSyncedAt(detail.lastSyncedAt),
        isActive: true
      }
    });

    await recreateChildren(detail.id);

    if (detail.schedules.length > 0) {
      await prisma.certificationSchedule.createMany({
        data: detail.schedules.map((schedule, index) => ({
          id: schedule.id,
          certificationId: detail.id,
          roundLabel: schedule.roundLabel,
          applicationStartAt: parseDate(schedule.applicationStartAt),
          applicationEndAt: parseDate(schedule.applicationEndAt),
          examStartAt: parseDate(schedule.examStartAt),
          resultAnnounceAt: parseDate(schedule.resultAnnounceAt),
          status: schedule.status,
          statusLabel: schedule.statusLabel,
          sortOrder: index
        }))
      });
    }

    if (detail.examSubjects.length > 0) {
      await prisma.certificationSubject.createMany({
        data: detail.examSubjects.map((name, index) => ({
          id: `${detail.id}-subject-${index + 1}`,
          certificationId: detail.id,
          name,
          sortOrder: index
        }))
      });
    }

    if (detail.qualificationRequirements.length > 0) {
      await prisma.certificationRequirement.createMany({
        data: detail.qualificationRequirements.map((label, index) => ({
          id: `${detail.id}-requirement-${index + 1}`,
          certificationId: detail.id,
          label,
          sortOrder: index
        }))
      });
    }

    if (detail.fees.length > 0) {
      await prisma.certificationFee.createMany({
        data: detail.fees.map((fee, index) => ({
          id: `${detail.id}-fee-${index + 1}`,
          certificationId: detail.id,
          label: fee.label,
          amount: fee.amount,
          currency: fee.currency,
          sortOrder: index
        }))
      });
    }

    if (detail.sourceBadges.length > 0) {
      await prisma.certificationSource.createMany({
        data: detail.sourceBadges.map((source, index) => ({
          id: `${detail.id}-source-${index + 1}`,
          certificationId: detail.id,
          sourceCode: source.sourceCode,
          sourceName: source.sourceName,
          freshness: source.freshness
        }))
      });
    }

    if (detail.externalLinks.length > 0) {
      await prisma.certificationExternalLink.createMany({
        data: detail.externalLinks.map((link, index) => ({
          id: `${detail.id}-link-${index + 1}`,
          certificationId: detail.id,
          type: link.type,
          url: link.url,
          sortOrder: index
        }))
      });
    }

    if (detail.recommendationHints.length > 0) {
      await prisma.certificationRecommendationHint.createMany({
        data: detail.recommendationHints.map((label, index) => ({
          id: `${detail.id}-hint-${index + 1}`,
          certificationId: detail.id,
          label,
          sortOrder: index
        }))
      });
    }
  }
}

async function seedDemoUser() {
  const passwordHash = await bcrypt.hash("demo1234!", 10);

  await prisma.user.upsert({
    where: { id: DEMO_USER_ID },
    create: {
      id: DEMO_USER_ID,
      email: "demo@certnavi.kr",
      name: "데모 사용자",
      displayName: "데모 사용자",
      passwordHash
    },
    update: {
      email: "demo@certnavi.kr",
      name: "데모 사용자",
      displayName: "데모 사용자",
      passwordHash
    }
  });

  await prisma.userBookmark.upsert({
    where: {
      userId_certificationId: {
        userId: DEMO_USER_ID,
        certificationId: "electrical-engineer"
      }
    },
    create: {
      id: "bookmark-demo-electrical-engineer",
      userId: DEMO_USER_ID,
      certificationId: "electrical-engineer"
    },
    update: {}
  });

  const alerts = [
    {
      id: "alert-demo-electrical-application-open",
      certificationId: "electrical-engineer",
      alertType: "APPLICATION_OPEN" as const,
      channel: "EMAIL" as const,
      leadTimeValue: 1,
      leadTimeUnit: "DAY" as const,
      enabled: true
    },
    {
      id: "alert-demo-electrical-exam-date",
      certificationId: "electrical-engineer",
      alertType: "EXAM_DATE" as const,
      channel: "WEB" as const,
      leadTimeValue: 3,
      leadTimeUnit: "DAY" as const,
      enabled: true
    },
    {
      id: "alert-demo-security-result",
      certificationId: "information-security-industrial",
      alertType: "RESULT_ANNOUNCEMENT" as const,
      channel: "WEB" as const,
      leadTimeValue: 6,
      leadTimeUnit: "HOUR" as const,
      enabled: false
    }
  ];

  for (const alert of alerts) {
    await prisma.userAlert.upsert({
      where: { id: alert.id },
      create: {
        ...alert,
        userId: DEMO_USER_ID
      },
      update: {
        certificationId: alert.certificationId,
        alertType: alert.alertType,
        channel: alert.channel,
        leadTimeValue: alert.leadTimeValue,
        leadTimeUnit: alert.leadTimeUnit,
        enabled: alert.enabled
      }
    });
  }

  await prisma.userProfile.upsert({
    where: { userId: DEMO_USER_ID },
    create: {
      userId: DEMO_USER_ID,
      major: "전기공학",
      targetJob: "전기설비 엔지니어",
      region: "서울",
      alertEmail: "demo@certnavi.kr",
      webPushEnabled: true
    },
    update: {
      major: "전기공학",
      targetJob: "전기설비 엔지니어",
      region: "서울",
      alertEmail: "demo@certnavi.kr",
      webPushEnabled: true
    }
  });
}

async function main() {
  await seedCertification();
  await seedDemoUser();
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
