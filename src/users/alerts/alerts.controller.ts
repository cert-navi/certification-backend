import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post, UseGuards } from "@nestjs/common";
import { AuthenticatedUser } from "../../auth/auth.types";
import { CurrentUser } from "../../auth/current-user.decorator";
import { JwtAuthGuard } from "../../auth/jwt-auth.guard";
import { AlertsService } from "./alerts.service";
import { CreateAlertDto } from "./dto/create-alert.dto";
import { UpdateAlertDto } from "./dto/update-alert.dto";

@Controller("users/me/alerts")
@UseGuards(JwtAuthGuard)
export class AlertsController {
  constructor(private readonly alertsService: AlertsService) {}

  @Get()
  findAll(@CurrentUser() user: AuthenticatedUser) {
    return this.alertsService.findAll(user);
  }

  @Post()
  async create(@Body() dto: CreateAlertDto, @CurrentUser() user: AuthenticatedUser) {
    const item = await this.alertsService.create(dto, user);

    if (!item) {
      throw new NotFoundException({
        item: null,
        message: "Certification not found"
      });
    }

    return { item };
  }

  @Patch(":alertId")
  async update(@Param("alertId") alertId: string, @Body() dto: UpdateAlertDto, @CurrentUser() user: AuthenticatedUser) {
    const item = await this.alertsService.update(alertId, dto, user);

    if (!item) {
      throw new NotFoundException({
        item: null,
        message: "Alert not found"
      });
    }

    return { item };
  }

  @Delete(":alertId")
  async delete(@Param("alertId") alertId: string, @CurrentUser() user: AuthenticatedUser) {
    const item = await this.alertsService.delete(alertId, user);
    return { item };
  }
}
