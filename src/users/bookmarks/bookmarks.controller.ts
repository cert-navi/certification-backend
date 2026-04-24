import { Body, Controller, Delete, Get, NotFoundException, Param, Post } from "@nestjs/common";
import { UseGuards } from "@nestjs/common";
import { AuthenticatedUser } from "../../auth/auth.types";
import { CurrentUser } from "../../auth/current-user.decorator";
import { JwtAuthGuard } from "../../auth/jwt-auth.guard";
import { BookmarksService } from "./bookmarks.service";
import { CreateBookmarkDto } from "./dto/create-bookmark.dto";

@Controller("users/me/bookmarks")
@UseGuards(JwtAuthGuard)
export class BookmarksController {
  constructor(private readonly bookmarksService: BookmarksService) {}

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.bookmarksService.findAll(user);
  }

  @Post()
  async create(@Body() dto: CreateBookmarkDto, @CurrentUser() user: AuthenticatedUser) {
    const item = await this.bookmarksService.create(dto, user);

    if (!item) {
      throw new NotFoundException({
        item: null,
        message: "Certification not found"
      });
    }

    return { item };
  }

  @Delete(":certificationId")
  async delete(@Param("certificationId") certificationId: string, @CurrentUser() user: AuthenticatedUser) {
    const item = await this.bookmarksService.delete(certificationId, user);
    return { item };
  }
}
