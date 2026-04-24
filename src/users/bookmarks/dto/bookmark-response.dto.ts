import { CertificationSummaryDto } from "../../../certifications/dto/certification-response.dto";

export interface BookmarkDto {
  id: string;
  certificationId: string;
  certificationName: string;
  createdAt: string;
  certification: CertificationSummaryDto;
}

export interface DeletedBookmarkDto {
  certificationId: string;
  deleted: boolean;
}
