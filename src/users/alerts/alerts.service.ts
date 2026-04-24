import { Inject, Injectable } from "@nestjs/common";
import { AuthenticatedUser } from "../../auth/auth.types";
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

  findAll(user?: AuthenticatedUser) {
    return this.alertRepository.findAll(this.currentUserService.getCurrentUserId(user));
  }

  create(dto: CreateAlertDto, user?: AuthenticatedUser) {
    return this.alertRepository.create(this.currentUserService.getCurrentUserId(user), dto);
  }

  update(alertId: string, dto: UpdateAlertDto, user?: AuthenticatedUser) {
    return this.alertRepository.update(this.currentUserService.getCurrentUserId(user), alertId, dto);
  }

  delete(alertId: string, user?: AuthenticatedUser) {
    return this.alertRepository.delete(this.currentUserService.getCurrentUserId(user), alertId);
  }
}
