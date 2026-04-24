import { Injectable } from "@nestjs/common";
import { AlertChannel, AlertType, LeadTimeUnit, Prisma } from "@prisma/client";
import { ListResponseDto } from "../../../common/dto/list-response.dto";
import { PrismaService } from "../../../prisma/prisma.service";
import { AlertDto, DeletedAlertDto } from "../dto/alert-response.dto";
import { CreateAlertDto } from "../dto/create-alert.dto";
import { UpdateAlertDto } from "../dto/update-alert.dto";
import { AlertRepository } from "./alert.repository";

type AlertWithCertification = Prisma.UserAlertGetPayload<{
  include: {
    certification: true;
  };
}>;

const alertTypeLabels: Record<AlertType, string> = {
  APPLICATION_OPEN: "접수 시작",
  APPLICATION_CLOSE: "접수 마감",
  EXAM_DATE: "시험일",
  RESULT_ANNOUNCEMENT: "결과 발표"
};

const channelLabels: Record<AlertChannel, string> = {
  WEB: "웹",
  EMAIL: "이메일"
};

const leadTimeUnitLabels: Record<LeadTimeUnit, string> = {
  MINUTE: "분",
  HOUR: "시간",
  DAY: "일"
};

@Injectable()
export class PrismaAlertRepository implements AlertRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string): Promise<ListResponseDto<AlertDto>> {
    const items = await this.prisma.userAlert.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: { certification: true }
    });

    return {
      items: items.map((item) => this.toAlertDto(item)),
      page: 1,
      pageSize: items.length,
      total: items.length
    };
  }

  async create(userId: string, dto: CreateAlertDto): Promise<AlertDto | null> {
    const certification = await this.prisma.certification.findFirst({
      where: {
        id: dto.certificationId,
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

    const existing = await this.prisma.userAlert.findFirst({
      where: {
        userId,
        certificationId: dto.certificationId,
        alertType: dto.alertType,
        channel: dto.channel
      },
      include: { certification: true }
    });

    if (existing) {
      return this.toAlertDto(existing);
    }

    const item = await this.prisma.userAlert.create({
      data: {
        userId,
        certificationId: dto.certificationId,
        alertType: dto.alertType,
        channel: dto.channel,
        leadTimeValue: dto.leadTimeValue,
        leadTimeUnit: dto.leadTimeUnit,
        enabled: dto.enabled ?? true
      },
      include: { certification: true }
    });

    return this.toAlertDto(item);
  }

  async update(userId: string, alertId: string, dto: UpdateAlertDto): Promise<AlertDto | null> {
    const existing = await this.prisma.userAlert.findFirst({
      where: {
        id: alertId,
        userId
      }
    });

    if (!existing) {
      return null;
    }

    const item = await this.prisma.userAlert.update({
      where: { id: alertId },
      data: dto,
      include: { certification: true }
    });

    return this.toAlertDto(item);
  }

  async delete(userId: string, alertId: string): Promise<DeletedAlertDto> {
    const result = await this.prisma.userAlert.deleteMany({
      where: {
        id: alertId,
        userId
      }
    });

    return {
      alertId,
      deleted: result.count > 0
    };
  }

  private toAlertDto(alert: AlertWithCertification): AlertDto {
    return {
      id: alert.id,
      certificationId: alert.certificationId,
      certificationName: alert.certification.nameKo,
      alertType: alert.alertType,
      alertTypeLabel: alertTypeLabels[alert.alertType],
      channel: alert.channel,
      channelLabel: channelLabels[alert.channel],
      leadTimeValue: alert.leadTimeValue,
      leadTimeUnit: alert.leadTimeUnit,
      leadTimeLabel: `${alert.leadTimeValue}${leadTimeUnitLabels[alert.leadTimeUnit]} 전`,
      enabled: alert.enabled,
      createdAt: alert.createdAt.toISOString(),
      updatedAt: alert.updatedAt.toISOString()
    };
  }
}
