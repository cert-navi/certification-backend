import { Body, Controller, Delete, Get, NotFoundException, Param, Post } from "@nestjs/common";
import { BookmarksService } from "./bookmarks.service";
import { CreateBookmarkDto } from "./dto/create-bookmark.dto";

@Controller("users/me/bookmarks")
export class BookmarksController {
  constructor(private readonly bookmarksService: BookmarksService) {}

  @Get()
  findAll() {
    return this.bookmarksService.findAll();
  }

  @Post()
  async create(@Body() dto: CreateBookmarkDto) {
    const item = await this.bookmarksService.create(dto);

    if (!item) {
      throw new NotFoundException({
        item: null,
        message: "Certification not found"
      });
    }

    return { item };
  }

  @Delete(":certificationId")
  async delete(@Param("certificationId") certificationId: string) {
    const item = await this.bookmarksService.delete(certificationId);
    return { item };
  }
}
