import { Inject, Injectable } from "@nestjs/common";
import { CurrentUserService } from "../current-user.service";
import { CreateAlertDto } from "./dto/create-alert.dto";
import { UpdateAlertDto } from "./dto/update-alert.dto";
import { ALERT_REPOSITORY, AlertRepository } from "./repositories/alert.repository";

@Injectable()
export class AlertsService {
  constructor(
    private readonly currentUserService: CurrentUserService,
    @Inject(ALERT_REPOSITORY)
    private readonly alertRepository: AlertRepository
  ) {}

  findAll() {
    return this.alertRepository.findAll(this.currentUserService.getCurrentUserId());
  }

  create(dto: CreateAlertDto) {
    return this.alertRepository.create(this.currentUserService.getCurrentUserId(), dto);
  }

  update(alertId: string, dto: UpdateAlertDto) {
    return this.alertRepository.update(this.currentUserService.getCurrentUserId(), alertId, dto);
  }

  delete(alertId: string) {
    return this.alertRepository.delete(this.currentUserService.getCurrentUserId(), alertId);
  }
}
