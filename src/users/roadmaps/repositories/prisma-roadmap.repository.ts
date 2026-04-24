import { Injectable } from "@nestjs/common";
import { UserRoadmap, UserRoadmapStep } from "@prisma/client";
import { PrismaService } from "../../../prisma/prisma.service";
import { CreateRoadmapDto } from "../dto/create-roadmap.dto";
import { RoadmapDto } from "../dto/roadmap-response.dto";
import { RoadmapRepository } from "./roadmap.repository";

type RoadmapWithSteps = UserRoadmap & { steps: UserRoadmapStep[] };

@Injectable()
export class PrismaRoadmapRepository implements RoadmapRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(userId: string) {
    const [items, total] = await this.prisma.$transaction([
      this.prisma.userRoadmap.findMany({
        where: { userId },
        include: { steps: { orderBy: { position: "asc" } } },
        orderBy: { createdAt: "desc" },
        take: 20
      }),
      this.prisma.userRoadmap.count({ where: { userId } })
    ]);

    return {
      items: items.map((roadmap) => this.toRoadmapDto(roadmap)),
      page: 1,
      pageSize: 20,
      total
    };
  }

  async findOne(userId: string, roadmapId: string) {
    const roadmap = await this.prisma.userRoadmap.findFirst({
      where: { id: roadmapId, userId },
      include: { steps: { orderBy: { position: "asc" } } }
    });

    return roadmap ? this.toRoadmapDto(roadmap) : null;
  }

  async create(userId: string, dto: CreateRoadmapDto) {
    await this.ensureUser(userId);

    const roadmap = await this.prisma.userRoadmap.create({
      data: {
        userId,
        title: dto.title,
        summary: dto.summary,
        major: dto.major,
        targetJob: dto.targetJob,
        experienceLevel: dto.experienceLevel,
        availablePeriod: dto.availablePeriod,
        notes: dto.notes,
        steps: {
          create: dto.steps.map((step) => ({
            position: step.position,
            title: step.title,
            description: step.description,
            expectedPeriod: step.expectedPeriod,
            certificationNames: step.certificationNames,
            reasons: step.reasons,
            warnings: step.warnings
          }))
        }
      },
      include: { steps: { orderBy: { position: "asc" } } }
    });

    return this.toRoadmapDto(roadmap);
  }

  async delete(userId: string, roadmapId: string) {
    const result = await this.prisma.userRoadmap.deleteMany({
      where: { id: roadmapId, userId }
    });

    return result.count > 0;
  }

  private async ensureUser(userId: string) {
    await this.prisma.user.upsert({
      where: { id: userId },
      create: {
        id: userId,
        email: `${userId}@certnavi.local`,
        name: "개발 사용자",
        displayName: "개발 사용자"
      },
      update: {}
    });
  }

  private toRoadmapDto(roadmap: RoadmapWithSteps): RoadmapDto {
    return {
      id: roadmap.id,
      userId: roadmap.userId,
      title: roadmap.title,
      summary: roadmap.summary,
      major: roadmap.major ?? undefined,
      targetJob: roadmap.targetJob ?? undefined,
      experienceLevel: roadmap.experienceLevel ?? undefined,
      availablePeriod: roadmap.availablePeriod ?? undefined,
      notes: roadmap.notes ?? undefined,
      createdAt: roadmap.createdAt.toISOString(),
      updatedAt: roadmap.updatedAt.toISOString(),
      steps: roadmap.steps.map((step) => ({
        id: step.id,
        position: step.position,
        title: step.title,
        description: step.description ?? undefined,
        expectedPeriod: step.expectedPeriod ?? undefined,
        certificationNames: step.certificationNames,
        reasons: step.reasons,
        warnings: step.warnings
      }))
    };
  }
}
