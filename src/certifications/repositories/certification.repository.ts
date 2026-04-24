import { ListResponseDto } from "../../common/dto/list-response.dto";
import { CertificationDetailDto, CertificationSummaryDto } from "../dto/certification-response.dto";
import { SearchCertificationsDto } from "../dto/search-certifications.dto";

export const CERTIFICATION_REPOSITORY = Symbol("CERTIFICATION_REPOSITORY");

export interface CertificationRepository {
  findAll(query: SearchCertificationsDto): Promise<ListResponseDto<CertificationSummaryDto>>;
  findOne(id: string): Promise<CertificationDetailDto | null>;
}
