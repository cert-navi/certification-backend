import { Injectable } from "@nestjs/common";
import { UserProfile } from "@prisma/client";
import { PrismaService } from "../../../prisma/prisma.service";
import { UserProfileDto } from "../dto/profile-response.dto";
import { UpdateProfileDto } from "../dto/update-profile.dto";
import { ProfileRepository } from "./profile.repository";

@Injectable()
export class PrismaProfileRepository implements ProfileRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(userId: string): Promise<UserProfileDto> {
    const profile = await this.ensureProfile(userId);
    return this.toProfileDto(profile);
  }

  async update(userId: string, dto: UpdateProfileDto): Promise<UserProfileDto> {
    await this.ensureUser(userId);

    const profile = await this.prisma.userProfile.upsert({
      where: { userId },
      create: {
        userId,
        major: dto.major,
        targetJob: dto.targetJob,
        region: dto.region,
        alertEmail: dto.alertEmail,
        webPushEnabled: dto.webPushEnabled ?? true
      },
      update: dto
    });

    return this.toProfileDto(profile);
  }

  private async ensureProfile(userId: string) {
    await this.ensureUser(userId);

    return this.prisma.userProfile.upsert({
      where: { userId },
      create: {
        userId,
        major: null,
        targetJob: null,
        region: null,
        alertEmail: `${userId}@certnavi.local`,
        webPushEnabled: true
      },
      update: {}
    });
  }

  private async ensureUser(userId: string) {
    await this.prisma.user.upsert({
      where: { id: userId },
      create: {
        id: userId,
        email: `${userId}@certnavi.local`,
        name: "개발 사용자"
      },
      update: {}
    });
  }

  private toProfileDto(profile: UserProfile): UserProfileDto {
    return {
      userId: profile.userId,
      major: profile.major ?? undefined,
      targetJob: profile.targetJob ?? undefined,
      region: profile.region ?? undefined,
      alertEmail: profile.alertEmail ?? undefined,
      webPushEnabled: profile.webPushEnabled,
      createdAt: profile.createdAt.toISOString(),
      updatedAt: profile.updatedAt.toISOString()
    };
  }
}
