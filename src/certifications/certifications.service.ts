import { Inject, Injectable } from "@nestjs/common";
import { SearchCertificationsDto } from "./dto/search-certifications.dto";
import { CERTIFICATION_REPOSITORY, CertificationRepository } from "./repositories/certification.repository";

@Injectable()
export class CertificationsService {
  constructor(
    @Inject(CERTIFICATION_REPOSITORY)
    private readonly certificationRepository: CertificationRepository
  ) {}

  findAll(query: SearchCertificationsDto) {
    return this.certificationRepository.findAll(query);
  }

  findOne(id: string) {
    return this.certificationRepository.findOne(id);
  }
}
