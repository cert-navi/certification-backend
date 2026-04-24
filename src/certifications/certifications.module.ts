import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { CertificationsController } from "./certifications.controller";
import { CertificationsService } from "./certifications.service";
import { CERTIFICATION_REPOSITORY } from "./repositories/certification.repository";
import { FixtureCertificationRepository } from "./repositories/fixture-certification.repository";
import { PrismaCertificationRepository } from "./repositories/prisma-certification.repository";

@Module({
  imports: [PrismaModule],
  controllers: [CertificationsController],
  providers: [
    CertificationsService,
    FixtureCertificationRepository,
    PrismaCertificationRepository,
    {
      provide: CERTIFICATION_REPOSITORY,
      useFactory: (
        fixtureRepository: FixtureCertificationRepository,
        prismaRepository: PrismaCertificationRepository
      ) => {
        return process.env.CERTIFICATION_DATA_SOURCE === "prisma" ? prismaRepository : fixtureRepository;
      },
      inject: [FixtureCertificationRepository, PrismaCertificationRepository]
    }
  ]
})
export class CertificationsModule {}
