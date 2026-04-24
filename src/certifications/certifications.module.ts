import { Module } from "@nestjs/common";
import { CertificationsController } from "./certifications.controller";
import { CertificationsService } from "./certifications.service";
import { CERTIFICATION_REPOSITORY } from "./repositories/certification.repository";
import { FixtureCertificationRepository } from "./repositories/fixture-certification.repository";

@Module({
  controllers: [CertificationsController],
  providers: [
    CertificationsService,
    FixtureCertificationRepository,
    {
      provide: CERTIFICATION_REPOSITORY,
      useExisting: FixtureCertificationRepository
    }
  ]
})
export class CertificationsModule {}
