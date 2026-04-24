import { Injectable } from "@nestjs/common";
import { ListResponseDto } from "../../common/dto/list-response.dto";
import { PrismaService } from "../../prisma/prisma.service";
import { CertificationDetailDto, CertificationSummaryDto } from "../dto/certification-response.dto";
import { SearchCertificationsDto } from "../dto/search-certifications.dto";
import { CertificationRepository } from "./certification.repository";

@Injectable()
export class PrismaCertificationRepository implements CertificationRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(_query: SearchCertificationsDto): Promise<ListResponseDto<CertificationSummaryDto>> {
    throw new Error("PrismaCertificationRepository is prepared for the DB phase and is not wired yet.");
  }

  async findOne(_id: string): Promise<CertificationDetailDto | null> {
    throw new Error("PrismaCertificationRepository is prepared for the DB phase and is not wired yet.");
  }
}
