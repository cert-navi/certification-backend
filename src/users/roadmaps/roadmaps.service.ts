import { Inject, Injectable } from "@nestjs/common";
import { AuthenticatedUser } from "../../auth/auth.types";
import { CurrentUserService } from "../current-user.service";
import { CreateRoadmapDto } from "./dto/create-roadmap.dto";
import { DeletedRoadmapDto } from "./dto/roadmap-response.dto";
import { ROADMAP_REPOSITORY, RoadmapRepository } from "./repositories/roadmap.repository";

@Injectable()
export class RoadmapsService {
  constructor(
    private readonly currentUserService: CurrentUserService,
    @Inject(ROADMAP_REPOSITORY)
    private readonly roadmapRepository: RoadmapRepository
  ) {}

  findAll(user?: AuthenticatedUser) {
    return this.roadmapRepository.findAll(this.currentUserService.getCurrentUserId(user));
  }

  findOne(roadmapId: string, user?: AuthenticatedUser) {
    return this.roadmapRepository.findOne(this.currentUserService.getCurrentUserId(user), roadmapId);
  }

  create(dto: CreateRoadmapDto, user?: AuthenticatedUser) {
    return this.roadmapRepository.create(this.currentUserService.getCurrentUserId(user), dto);
  }

  async delete(roadmapId: string, user?: AuthenticatedUser): Promise<DeletedRoadmapDto> {
    const deleted = await this.roadmapRepository.delete(this.currentUserService.getCurrentUserId(user), roadmapId);
    return { roadmapId, deleted };
  }
}
