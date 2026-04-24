import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { CurrentUserService } from "./current-user.service";
import { BookmarksController } from "./bookmarks/bookmarks.controller";
import { BookmarksService } from "./bookmarks/bookmarks.service";
import { BOOKMARK_REPOSITORY } from "./bookmarks/repositories/bookmark.repository";
import { PrismaBookmarkRepository } from "./bookmarks/repositories/prisma-bookmark.repository";

@Module({
  imports: [PrismaModule],
  controllers: [BookmarksController],
  providers: [
    CurrentUserService,
    BookmarksService,
    PrismaBookmarkRepository,
    {
      provide: BOOKMARK_REPOSITORY,
      useExisting: PrismaBookmarkRepository
    }
  ]
})
export class UsersModule {}
