import { Injectable } from "@nestjs/common";
import { DifficultyLevel, ExternalLinkType, Prisma, QualificationType, ScheduleStatus, SourceFreshness } from "@prisma/client";
import { ListResponseDto } from "../../common/dto/list-response.dto";
import { PrismaService } from "../../prisma/prisma.service";
import { CertificationDetailDto, CertificationSummaryDto, ScheduleSummaryDto } from "../dto/certification-response.dto";
import { SearchCertificationsDto } from "../dto/search-certifications.dto";
import { CertificationRepository } from "./certification.repository";

type CertificationWithSummaryRelations = Prisma.CertificationGetPayload<{
  include: {
    schedules: true;
  };
}>;

type CertificationWithDetailRelations = Prisma.CertificationGetPayload<{
  include: {
    schedules: true;
    subjects: true;
    requirements: true;
    fees: true;
    sources: true;
    externalLinks: true;
    recommendationHints: true;
  };
}>;

@Injectable()
export class PrismaCertificationRepository implements CertificationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: SearchCertificationsDto): Promise<ListResponseDto<CertificationSummaryDto>> {
    const { page = 1, size = 20, sort = "relevance" } = query;
    const where = this.buildWhere(query);
    const orderBy = this.buildOrderBy(sort);
    const skip = (page - 1) * size;

    const [items, total] = await this.prisma.$transaction([
      this.prisma.certification.findMany({
        where,
        orderBy,
        skip,
        take: size,
        include: {
          schedules: {
            orderBy: [{ applicationStartAt: "asc" }, { sortOrder: "asc" }],
            take: 1
          }
        }
      }),
      this.prisma.certification.count({ where })
    ]);

    return {
      items: items.map((item) => this.toSummaryDto(item)),
      page,
      pageSize: size,
      total
    };
  }

  async findOne(id: string): Promise<CertificationDetailDto | null> {
    const item = await this.prisma.certification.findFirst({
      where: {
        id,
        isActive: true
      },
      include: {
        schedules: {
          orderBy: [{ sortOrder: "asc" }, { applicationStartAt: "asc" }]
        },
        subjects: {
          orderBy: { sortOrder: "asc" }
        },
        requirements: {
          orderBy: { sortOrder: "asc" }
        },
        fees: {
          orderBy: { sortOrder: "asc" }
        },
        sources: true,
        externalLinks: {
          orderBy: { sortOrder: "asc" }
        },
        recommendationHints: {
          orderBy: { sortOrder: "asc" }
        }
      }
    });

    return item ? this.toDetailDto(item) : null;
  }

  private buildWhere(query: SearchCertificationsDto): Prisma.CertificationWhereInput {
    const keyword = query.q?.trim();

    return {
      isActive: true,
      ...(keyword
        ? {
            OR: [
              { nameKo: { contains: keyword, mode: "insensitive" as const } },
              { issuerName: { contains: keyword, mode: "insensitive" as const } },
              { fieldName: { contains: keyword, mode: "insensitive" as const } }
            ]
          }
        : {}),
      ...(query.qualificationType ? { qualificationType: query.qualificationType as QualificationType } : {}),
      ...(query.field ? { fieldName: query.field } : {}),
      ...(query.degreeOfDifficulty ? { difficulty: query.degreeOfDifficulty as DifficultyLevel } : {})
    };
  }

  private buildOrderBy(sort: NonNullable<SearchCertificationsDto["sort"]>): Prisma.CertificationOrderByWithRelationInput[] {
    if (sort === "alphabetical") {
      return [{ nameKo: "asc" }];
    }

    if (sort === "latest_schedule") {
      return [{ updatedAt: "desc" }];
    }

    if (sort === "popular") {
      return [{ updatedAt: "desc" }];
    }

    return [{ createdAt: "asc" }];
  }

  private toSummaryDto(certification: CertificationWithSummaryRelations): CertificationSummaryDto {
    return {
      id: certification.id,
      name: certification.nameKo,
      qualificationType: certification.qualificationType,
      qualificationTypeLabel: certification.qualificationTypeLabel,
      field: certification.fieldName ?? undefined,
      issuer: certification.issuerName ?? undefined,
      difficulty: certification.difficulty,
      difficultyLabel: certification.difficultyLabel ?? undefined,
      officialApplyUrl: certification.officialApplyUrl ?? undefined,
      nextSchedule: this.toScheduleSummary(certification.schedules[0]),
      isBookmarked: false
    };
  }

  private toDetailDto(certification: CertificationWithDetailRelations): CertificationDetailDto {
    return {
      ...this.toSummaryDto(certification),
      description: certification.description ?? undefined,
      examSubjects: certification.subjects.map((subject) => subject.name),
      qualificationRequirements: certification.requirements.map((requirement) => requirement.label),
      passingCriteria: certification.passingCriteria ?? undefined,
      fees: certification.fees.map((fee) => ({
        label: fee.label,
        amount: fee.amount,
        currency: "KRW"
      })),
      sourceBadges: certification.sources.map((source) => ({
        sourceCode: source.sourceCode,
        sourceName: source.sourceName,
        freshness: this.toSourceFreshness(source.freshness)
      })),
      externalLinks: certification.externalLinks.map((link) => ({
        type: this.toExternalLinkType(link.type),
        url: link.url
      })),
      recommendationHints: certification.recommendationHints.map((hint) => hint.label),
      officialDetailUrl: certification.officialDetailUrl ?? undefined,
      lastSyncedAt: certification.lastSyncedAt?.toISOString(),
      schedules: certification.schedules.map((schedule) => ({
        id: schedule.id,
        roundLabel: schedule.roundLabel,
        applicationStartAt: schedule.applicationStartAt?.toISOString(),
        applicationEndAt: schedule.applicationEndAt?.toISOString(),
        examStartAt: schedule.examStartAt?.toISOString(),
        resultAnnounceAt: schedule.resultAnnounceAt?.toISOString(),
        status: this.toScheduleStatus(schedule.status),
        statusLabel: schedule.statusLabel
      }))
    };
  }

  private toScheduleSummary(schedule: CertificationWithSummaryRelations["schedules"][number] | undefined): ScheduleSummaryDto | undefined {
    if (!schedule) {
      return undefined;
    }

    return {
      roundLabel: schedule.roundLabel,
      applicationStartAt: schedule.applicationStartAt?.toISOString(),
      applicationEndAt: schedule.applicationEndAt?.toISOString(),
      examStartAt: schedule.examStartAt?.toISOString(),
      resultAnnounceAt: schedule.resultAnnounceAt?.toISOString()
    };
  }

  private toSourceFreshness(freshness: SourceFreshness): CertificationDetailDto["sourceBadges"][number]["freshness"] {
    return freshness;
  }

  private toExternalLinkType(type: ExternalLinkType): CertificationDetailDto["externalLinks"][number]["type"] {
    return type;
  }

  private toScheduleStatus(status: ScheduleStatus): CertificationDetailDto["schedules"][number]["status"] {
    return status;
  }
}
