import { Injectable } from "@nestjs/common";
import { ListResponseDto } from "../../common/dto/list-response.dto";
import { certificationsFixture, certificationDetailsFixture } from "../../fixtures/certifications.fixture";
import { CertificationDetailDto, CertificationSummaryDto } from "../dto/certification-response.dto";
import { SearchCertificationsDto } from "../dto/search-certifications.dto";
import { CertificationRepository } from "./certification.repository";

@Injectable()
export class FixtureCertificationRepository implements CertificationRepository {
  async findAll(query: SearchCertificationsDto): Promise<ListResponseDto<CertificationSummaryDto>> {
    const { q, qualificationType, field, degreeOfDifficulty, sort = "relevance", page = 1, size = 20 } = query;

    const normalizedKeyword = q?.trim().toLowerCase();
    const filtered = certificationsFixture.filter((certification) => {
      const matchesKeyword =
        !normalizedKeyword ||
        certification.name.toLowerCase().includes(normalizedKeyword) ||
        certification.issuer?.toLowerCase().includes(normalizedKeyword) ||
        certification.field?.toLowerCase().includes(normalizedKeyword);

      const matchesQualificationType = !qualificationType || certification.qualificationType === qualificationType;
      const matchesField = !field || certification.field === field;
      const matchesDifficulty = !degreeOfDifficulty || certification.difficulty === degreeOfDifficulty;

      return matchesKeyword && matchesQualificationType && matchesField && matchesDifficulty;
    });

    const sorted = this.sortCertifications(filtered, sort);
    const start = (page - 1) * size;

    return {
      items: sorted.slice(start, start + size),
      page,
      pageSize: size,
      total: sorted.length
    };
  }

  async findOne(id: string): Promise<CertificationDetailDto | null> {
    return certificationDetailsFixture.find((certification) => certification.id === id) ?? null;
  }

  private sortCertifications(items: CertificationSummaryDto[], sort: NonNullable<SearchCertificationsDto["sort"]>) {
    return [...items].sort((a, b) => {
      if (sort === "alphabetical") {
        return a.name.localeCompare(b.name, "ko");
      }

      if (sort === "latest_schedule") {
        const aDate = a.nextSchedule?.applicationStartAt ?? "";
        const bDate = b.nextSchedule?.applicationStartAt ?? "";
        return aDate.localeCompare(bDate);
      }

      if (sort === "popular") {
        return Number(b.isBookmarked) - Number(a.isBookmarked);
      }

      return 0;
    });
  }
}
