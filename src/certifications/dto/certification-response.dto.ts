export interface ScheduleSummaryDto {
  roundLabel: string;
  applicationStartAt?: string;
  applicationEndAt?: string;
  examStartAt?: string;
  resultAnnounceAt?: string;
}

export interface CertificationSummaryDto {
  id: string;
  name: string;
  qualificationType:
    | "national_technical"
    | "national_professional"
    | "private"
    | "accredited_private";
  field?: string;
  issuer?: string;
  difficulty?: "introductory" | "intermediate" | "advanced";
  officialApplyUrl?: string;
  nextSchedule?: ScheduleSummaryDto;
  isBookmarked?: boolean;
}

export interface CertificationDetailDto extends CertificationSummaryDto {
  description?: string;
  examSubjects: string[];
  qualificationRequirements: string[];
  passingCriteria?: string;
  fees: Array<{
    label: string;
    amount: number;
    currency: "KRW";
  }>;
  sourceBadges: Array<{
    sourceCode: string;
    sourceName: string;
    freshness: "live" | "batch" | "cached";
  }>;
  externalLinks: Array<{
    type: "official_apply" | "official_detail" | "help" | "institution";
    url: string;
  }>;
  recommendationHints: string[];
}
