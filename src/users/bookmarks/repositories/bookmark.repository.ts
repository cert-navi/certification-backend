import { ListResponseDto } from "../../../common/dto/list-response.dto";
import { BookmarkDto } from "../dto/bookmark-response.dto";

export const BOOKMARK_REPOSITORY = Symbol("BOOKMARK_REPOSITORY");

export interface BookmarkRepository {
  findAll(userId: string): Promise<ListResponseDto<BookmarkDto>>;
  create(userId: string, certificationId: string): Promise<BookmarkDto | null>;
  delete(userId: string, certificationId: string): Promise<boolean>;
}
