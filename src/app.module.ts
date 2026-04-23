import { Module } from "@nestjs/common";
import { HealthModule } from "./health/health.module";
import { CertificationsModule } from "./certifications/certifications.module";

@Module({
  imports: [HealthModule, CertificationsModule]
})
export class AppModule {}
