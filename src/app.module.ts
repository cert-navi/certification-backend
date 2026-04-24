import { Module } from "@nestjs/common";
import { HealthModule } from "./health/health.module";
import { CertificationsModule } from "./certifications/certifications.module";
import { UsersModule } from "./users/users.module";

@Module({
  imports: [HealthModule, CertificationsModule, UsersModule]
})
export class AppModule {}
