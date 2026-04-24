import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post } from "@nestjs/common";
import { AlertsService } from "./alerts.service";
import { CreateAlertDto } from "./dto/create-alert.dto";
import { UpdateAlertDto } from "./dto/update-alert.dto";

@Controller("users/me/alerts")
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  @Get()
  findAll() {
    return this.alertsService.findAll();
  }

  @Post()
  async create(@Body() dto: CreateAlertDto) {
    const item = await this.alertsService.create(dto);

    if (!item) {
      throw new NotFoundException({
        item: null,
        message: "Certification not found"
      });
    }

    return { item };
  }

  @Patch(":alertId")
  async update(@Param("alertId") alertId: string, @Body() dto: UpdateAlertDto) {
    const item = await this.alertsService.update(alertId, dto);

    if (!item) {
      throw new NotFoundException({
        item: null,
        message: "Alert not found"
      });
    }

    return { item };
  }

  @Delete(":alertId")
  async delete(@Param("alertId") alertId: string) {
    const item = await this.alertsService.delete(alertId);
    return { item };
  }
}
