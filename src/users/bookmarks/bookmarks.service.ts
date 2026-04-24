import { Inject, Injectable } from "@nestjs/common";
import { AuthenticatedUser } from "../../auth/auth.types";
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

  findAll(user?: AuthenticatedUser) {
    return this.bookmarkRepository.findAll(this.currentUserService.getCurrentUserId(user));
  }

  create(dto: CreateBookmarkDto, user?: AuthenticatedUser) {
    return this.bookmarkRepository.create(this.currentUserService.getCurrentUserId(user), dto.certificationId);
  }

  async delete(certificationId: string, user?: AuthenticatedUser): Promise<DeletedBookmarkDto> {
    const deleted = await this.bookmarkRepository.delete(
      this.currentUserService.getCurrentUserId(user),
      certificationId
    );

    return {
      certificationId,
      deleted
    };
  }
}
