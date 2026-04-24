import { Injectable } from "@nestjs/common";
import { Prisma } from "@prisma/client";
import { CertificationSummaryDto } from "../../../certifications/dto/certification-response.dto";
import { ListResponseDto } from "../../../common/dto/list-response.dto";
import { PrismaService } from "../../../prisma/prisma.service";
import { BookmarkDto } from "../dto/bookmark-response.dto";
import { BookmarkRepository } from "./bookmark.repository";

type BookmarkWithCertification = Prisma.UserBookmarkGetPayload<{
  include: {
    certification: {
      include: {
        schedules: true;
      };
    };
  };
}>;

@Injectable()
export class PrismaBookmarkRepository implements BookmarkRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string): Promise<ListResponseDto<BookmarkDto>> {
    const items = await this.prisma.userBookmark.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        certification: {
          include: {
            schedules: {
              orderBy: [{ applicationStartAt: "asc" }, { sortOrder: "asc" }],
              take: 1
            }
          }
        }
      }
    });

    return {
      items: items.map((item) => this.toBookmarkDto(item)),
      page: 1,
      pageSize: items.length,
      total: items.length
    };
  }

  async create(userId: string, certificationId: string): Promise<BookmarkDto | null> {
    const certification = await this.prisma.certification.findFirst({
      where: {
        id: certificationId,
        isActive: true
      }
    });

    if (!certification) {
      return null;
    }

    await this.prisma.user.upsert({
      where: { id: userId },
      create: {
        id: userId,
        email: `${userId}@certnavi.local`,
        name: "개발 사용자"
      },
      update: {}
    });

    const bookmark = await this.prisma.userBookmark.upsert({
      where: {
        userId_certificationId: {
          userId,
          certificationId
        }
      },
      create: {
        userId,
        certificationId
      },
      update: {},
      include: {
        certification: {
          include: {
            schedules: {
              orderBy: [{ applicationStartAt: "asc" }, { sortOrder: "asc" }],
              take: 1
            }
          }
        }
      }
    });

    return this.toBookmarkDto(bookmark);
  }

  async delete(userId: string, certificationId: string): Promise<boolean> {
    const result = await this.prisma.userBookmark.deleteMany({
      where: {
        userId,
        certificationId
      }
    });

    return result.count > 0;
  }

  private toBookmarkDto(bookmark: BookmarkWithCertification): BookmarkDto {
    return {
      id: bookmark.id,
      certificationId: bookmark.certificationId,
      certificationName: bookmark.certification.nameKo,
      createdAt: bookmark.createdAt.toISOString(),
      certification: this.toCertificationSummary(bookmark)
    };
  }

  private toCertificationSummary(bookmark: BookmarkWithCertification): CertificationSummaryDto {
    const certification = bookmark.certification;
    const nextSchedule = certification.schedules[0];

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
      nextSchedule: nextSchedule
        ? {
            roundLabel: nextSchedule.roundLabel,
            applicationStartAt: nextSchedule.applicationStartAt?.toISOString(),
            applicationEndAt: nextSchedule.applicationEndAt?.toISOString(),
            examStartAt: nextSchedule.examStartAt?.toISOString(),
            resultAnnounceAt: nextSchedule.resultAnnounceAt?.toISOString()
          }
        : undefined,
      isBookmarked: true
    };
  }
}
