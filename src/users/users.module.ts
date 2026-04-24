import { Module } from "@nestjs/common";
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

@Module({
  imports: [PrismaModule],
  controllers: [BookmarksController, AlertsController],
  providers: [
    CurrentUserService,
    BookmarksService,
    AlertsService,
    PrismaBookmarkRepository,
    PrismaAlertRepository,
    {
      provide: BOOKMARK_REPOSITORY,
      useExisting: PrismaBookmarkRepository
    },
    {
      provide: ALERT_REPOSITORY,
      useExisting: PrismaAlertRepository
    }
  ]
})
export class UsersModule {}
