import { CreateRoadmapDto } from "../dto/create-roadmap.dto";
import { RoadmapDto } from "../dto/roadmap-response.dto";

export const ROADMAP_REPOSITORY = Symbol("ROADMAP_REPOSITORY");

export interface RoadmapRepository {
  findAll(userId: string): Promise<{ items: RoadmapDto[]; page: number; pageSize: number; total: number }>;
  findOne(userId: string, roadmapId: string): Promise<RoadmapDto | null>;
  create(userId: string, dto: CreateRoadmapDto): Promise<RoadmapDto>;
  delete(userId: string, roadmapId: string): Promise<boolean>;
}
