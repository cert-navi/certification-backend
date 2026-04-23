import { Injectable } from "@nestjs/common";
import { certificationsFixture, certificationDetailsFixture } from "../fixtures/certifications.fixture";
import { SearchCertificationsDto } from "./dto/search-certifications.dto";

@Injectable()
export class CertificationsService {
  findAll(query: SearchCertificationsDto) {
    const { q, qualificationType, field, degreeOfDifficulty, page = 1, size = 20 } = query;

    const filtered = certificationsFixture.filter((certification) => {
      const matchesKeyword =
        !q ||
        certification.name.toLowerCase().includes(q.toLowerCase()) ||
        certification.issuer?.toLowerCase().includes(q.toLowerCase()) ||
        certification.field?.toLowerCase().includes(q.toLowerCase());

      const matchesQualificationType = !qualificationType || certification.qualificationType === qualificationType;
      const matchesField = !field || certification.field === field;
      const matchesDifficulty = !degreeOfDifficulty || certification.difficulty === degreeOfDifficulty;

      return matchesKeyword && matchesQualificationType && matchesField && matchesDifficulty;
    });

    const start = (page - 1) * size;
    const items = filtered.slice(start, start + size);

    return {
      items,
      page,
      pageSize: size,
      total: filtered.length
    };
  }

  findOne(id: string) {
    return certificationDetailsFixture.find((certification) => certification.id === id);
  }
}
