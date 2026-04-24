import { Module } from "@nestjs/common";
import { HealthModule } from "./health/health.module";
import { CertificationsModule } from "./certifications/certifications.module";
import { UsersModule } from "./users/users.module";
import { AuthModule } from "./auth/auth.module";

@Module({
  imports: [HealthModule, CertificationsModule, UsersModule, AuthModule]
})
export class AppModule {}
