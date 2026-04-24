import { Controller, Get, NotFoundException, Param, Query } from "@nestjs/common";
import { CertificationsService } from "./certifications.service";
import { SearchCertificationsDto } from "./dto/search-certifications.dto";

@Controller("certifications")
export class CertificationsController {
  constructor(private readonly certificationsService: CertificationsService) {}

  @Get()
  async findAll(@Query() query: SearchCertificationsDto) {
    return this.certificationsService.findAll(query);
  }

  @Get(":id")
  async findOne(@Param("id") id: string) {
    const item = await this.certificationsService.findOne(id);

    if (!item) {
      throw new NotFoundException({
        item: null,
        message: "Certification not found"
      });
    }

    return { item };
  }
}
