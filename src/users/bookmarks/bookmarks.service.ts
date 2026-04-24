import { Inject, Injectable } from "@nestjs/common";
import { CurrentUserService } from "../current-user.service";
import { DeletedBookmarkDto } from "./dto/bookmark-response.dto";
import { CreateBookmarkDto } from "./dto/create-bookmark.dto";
import { BOOKMARK_REPOSITORY, BookmarkRepository } from "./repositories/bookmark.repository";

@Injectable()
export class BookmarksService {
  constructor(
    private readonly currentUserService: CurrentUserService,
    @Inject(BOOKMARK_REPOSITORY)
    private readonly bookmarkRepository: BookmarkRepository
  ) {}

  findAll() {
    return this.bookmarkRepository.findAll(this.currentUserService.getCurrentUserId());
  }

  create(dto: CreateBookmarkDto) {
    return this.bookmarkRepository.create(this.currentUserService.getCurrentUserId(), dto.certificationId);
  }

  async delete(certificationId: string): Promise<DeletedBookmarkDto> {
    const deleted = await this.bookmarkRepository.delete(
      this.currentUserService.getCurrentUserId(),
      certificationId
    );

    return {
      certificationId,
      deleted
    };
  }
}
