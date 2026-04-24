import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { PrismaModule } from "../prisma/prisma.module";
import { CurrentUserService } from "./current-user.service";
import { AlertsController } from "./alerts/alerts.controller";
import { AlertsService } from "./alerts/alerts.service";
import { ALERT_REPOSITORY } from "./alerts/repositories/alert.repository";
import { PrismaAlertRepository } from "./alerts/repositories/prisma-alert.repository";
import { BookmarksController } from "./bookmarks/bookmarks.controller";
import { BookmarksService } from "./bookmarks/bookmarks.service";
import { BOOKMARK_REPOSITORY } from "./bookmarks/repositories/bookmark.repository";
import { PrismaBookmarkRepository } from "./bookmarks/repositories/prisma-bookmark.repository";
import { ProfileController } from "./profile/profile.controller";
import { ProfileService } from "./profile/profile.service";
import { PROFILE_REPOSITORY } from "./profile/repositories/profile.repository";
import { PrismaProfileRepository } from "./profile/repositories/prisma-profile.repository";
import { RoadmapsController } from "./roadmaps/roadmaps.controller";
import { RoadmapsService } from "./roadmaps/roadmaps.service";
import { PrismaRoadmapRepository } from "./roadmaps/repositories/prisma-roadmap.repository";
import { ROADMAP_REPOSITORY } from "./roadmaps/repositories/roadmap.repository";

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [BookmarksController, AlertsController, ProfileController, RoadmapsController],
  providers: [
    CurrentUserService,
    BookmarksService,
    AlertsService,
    ProfileService,
    RoadmapsService,
    PrismaBookmarkRepository,
    PrismaAlertRepository,
    PrismaProfileRepository,
    PrismaRoadmapRepository,
    {
      provide: BOOKMARK_REPOSITORY,
      useExisting: PrismaBookmarkRepository
    },
    {
      provide: ALERT_REPOSITORY,
      useExisting: PrismaAlertRepository
    },
    {
      provide: PROFILE_REPOSITORY,
      useExisting: PrismaProfileRepository
    },
    {
      provide: ROADMAP_REPOSITORY,
      useExisting: PrismaRoadmapRepository
    }
  ]
})
export class UsersModule {}
