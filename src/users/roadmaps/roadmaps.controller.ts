import { Body, Controller, Delete, Get, NotFoundException, Param, Post, UseGuards } from "@nestjs/common";
import { AuthenticatedUser } from "../../auth/auth.types";
import { CurrentUser } from "../../auth/current-user.decorator";
import { JwtAuthGuard } from "../../auth/jwt-auth.guard";
import { CreateRoadmapDto } from "./dto/create-roadmap.dto";
import { RoadmapsService } from "./roadmaps.service";

@Controller("users/me/roadmaps")
@UseGuards(JwtAuthGuard)
export class RoadmapsController {
  constructor(private readonly roadmapsService: RoadmapsService) {}

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.roadmapsService.findAll(user);
  }

  @Post()
  async create(@Body() dto: CreateRoadmapDto, @CurrentUser() user: AuthenticatedUser) {
    const item = await this.roadmapsService.create(dto, user);
    return { item };
  }

  @Get(":roadmapId")
  async findOne(@Param("roadmapId") roadmapId: string, @CurrentUser() user: AuthenticatedUser) {
    const item = await this.roadmapsService.findOne(roadmapId, user);

    if (!item) {
      throw new NotFoundException({ item: null, message: "Roadmap not found" });
    }

    return { item };
  }

  @Delete(":roadmapId")
  async delete(@Param("roadmapId") roadmapId: string, @CurrentUser() user: AuthenticatedUser) {
    const item = await this.roadmapsService.delete(roadmapId, user);
    return { item };
  }
}
