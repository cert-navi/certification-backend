import { CertificationDetailDto, CertificationSummaryDto } from "../certifications/dto/certification-response.dto";

export const certificationsFixture: CertificationSummaryDto[] = [
  {
    id: "electrical-engineer",
    name: "전기기사",
    qualificationType: "national_technical",
    qualificationTypeLabel: "국가기술자격",
    field: "전기/전자",
    issuer: "한국산업인력공단",
    difficulty: "advanced",
    difficultyLabel: "상",
    officialApplyUrl: "https://www.q-net.or.kr",
    nextSchedule: {
      roundLabel: "2026-2회",
      applicationStartAt: "2026-05-10T09:00:00+09:00",
      applicationEndAt: "2026-05-13T18:00:00+09:00",
      examStartAt: "2026-06-08T09:00:00+09:00",
      resultAnnounceAt: "2026-07-12T09:00:00+09:00"
    },
    isBookmarked: true
  },
  {
    id: "information-security-industrial",
    name: "정보보안산업기사",
    qualificationType: "national_technical",
    qualificationTypeLabel: "국가기술자격",
    field: "정보통신",
    issuer: "한국산업인력공단",
    difficulty: "intermediate",
    difficultyLabel: "중",
    officialApplyUrl: "https://www.q-net.or.kr",
    nextSchedule: {
      roundLabel: "2026-3회",
      applicationStartAt: "2026-08-01T09:00:00+09:00",
      applicationEndAt: "2026-08-04T18:00:00+09:00",
      examStartAt: "2026-09-02T09:00:00+09:00",
      resultAnnounceAt: "2026-10-10T09:00:00+09:00"
    },
    isBookmarked: false
  },
  {
    id: "accounting-manager",
    name: "전산회계 1급",
    qualificationType: "private",
    qualificationTypeLabel: "민간자격",
    field: "회계/세무",
    issuer: "한국세무사회",
    difficulty: "introductory",
    difficultyLabel: "하",
    officialApplyUrl: "https://license.kacpta.or.kr",
    nextSchedule: {
      roundLabel: "2026-6월",
      applicationStartAt: "2026-06-03T10:00:00+09:00",
      applicationEndAt: "2026-06-06T18:00:00+09:00",
      examStartAt: "2026-06-21T10:00:00+09:00",
      resultAnnounceAt: "2026-06-30T10:00:00+09:00"
    },
    isBookmarked: false
  }
];

export const certificationDetailsFixture: CertificationDetailDto[] = [
  {
    ...certificationsFixture[0],
    description: "전기 설비의 설계, 시공, 유지관리 역량을 검증하는 대표 국가기술자격입니다.",
    examSubjects: ["전기자기학", "전력공학", "전기기기", "회로이론 및 제어공학", "전기설비기술기준"],
    qualificationRequirements: ["관련 학과 졸업(예정) 또는 동등 학력", "실무 경력 인정 기준 충족"],
    passingCriteria: "과목별 40점 이상, 평균 60점 이상",
    fees: [
      { label: "필기", amount: 19400, currency: "KRW" },
      { label: "실기", amount: 22600, currency: "KRW" }
    ],
    sourceBadges: [
      { sourceCode: "hrdk_technical", sourceName: "Q-Net", freshness: "live" },
      { sourceCode: "normalized", sourceName: "내부 정규화", freshness: "batch" }
    ],
    externalLinks: [
      { type: "official_apply", url: "https://www.q-net.or.kr" },
      { type: "official_detail", url: "https://www.q-net.or.kr" }
    ],
    recommendationHints: ["전기공학 전공과 높은 연관", "설비 유지보수/공기업 채용 수요와 연결"],
    officialDetailUrl: "https://www.q-net.or.kr",
    lastSyncedAt: "2026-04-23 15:40",
    schedules: [
      {
        id: "schedule-electrical-1",
        roundLabel: "2026-2회",
        applicationStartAt: "2026-05-10T09:00:00+09:00",
        applicationEndAt: "2026-05-13T18:00:00+09:00",
        examStartAt: "2026-06-08T09:00:00+09:00",
        resultAnnounceAt: "2026-07-12T09:00:00+09:00",
        status: "application_open",
        statusLabel: "접수 예정"
      }
    ]
  },
  {
    ...certificationsFixture[1],
    description: "정보보호 운영과 점검 역량을 다루는 산업기사 자격입니다.",
    examSubjects: ["정보보호 일반", "네트워크 보안", "시스템 보안"],
    qualificationRequirements: ["관련 전공 또는 경력 기준 충족"],
    passingCriteria: "과목별 40점 이상, 평균 60점 이상",
    fees: [{ label: "필기", amount: 20100, currency: "KRW" }],
    sourceBadges: [{ sourceCode: "hrdk_technical", sourceName: "Q-Net", freshness: "batch" }],
    externalLinks: [{ type: "official_apply", url: "https://www.q-net.or.kr" }],
    recommendationHints: ["보안 직무 입문에 적합"],
    officialDetailUrl: "https://www.q-net.or.kr",
    lastSyncedAt: "2026-04-22 11:10",
    schedules: [
      {
        id: "schedule-security-1",
        roundLabel: "2026-3회",
        applicationStartAt: "2026-08-01T09:00:00+09:00",
        applicationEndAt: "2026-08-04T18:00:00+09:00",
        examStartAt: "2026-09-02T09:00:00+09:00",
        resultAnnounceAt: "2026-10-10T09:00:00+09:00",
        status: "scheduled",
        statusLabel: "일정 예정"
      }
    ]
  },
  {
    ...certificationsFixture[2],
    description: "회계 기초 실무 역량을 검증하는 민간 자격입니다.",
    examSubjects: ["회계 원리", "전산 회계 실무"],
    qualificationRequirements: ["제한 없음"],
    passingCriteria: "합격 기준은 기관 공지 기준 적용",
    fees: [{ label: "응시료", amount: 25000, currency: "KRW" }],
    sourceBadges: [{ sourceCode: "private", sourceName: "한국세무사회", freshness: "cached" }],
    externalLinks: [{ type: "official_apply", url: "https://license.kacpta.or.kr" }],
    recommendationHints: ["회계 직무 전환의 입문 후보"],
    officialDetailUrl: "https://license.kacpta.or.kr",
    lastSyncedAt: "2026-04-20 09:00",
    schedules: [
      {
        id: "schedule-accounting-1",
        roundLabel: "2026-6월",
        applicationStartAt: "2026-06-03T10:00:00+09:00",
        applicationEndAt: "2026-06-06T18:00:00+09:00",
        examStartAt: "2026-06-21T10:00:00+09:00",
        resultAnnounceAt: "2026-06-30T10:00:00+09:00",
        status: "scheduled",
        statusLabel: "일정 예정"
      }
    ]
  }
];
