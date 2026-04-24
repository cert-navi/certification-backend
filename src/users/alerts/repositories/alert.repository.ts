import { ListResponseDto } from "../../../common/dto/list-response.dto";
import { AlertDto, DeletedAlertDto } from "../dto/alert-response.dto";
import { CreateAlertDto } from "../dto/create-alert.dto";
import { UpdateAlertDto } from "../dto/update-alert.dto";

export const ALERT_REPOSITORY = Symbol("ALERT_REPOSITORY");

export interface AlertRepository {
  findAll(userId: string): Promise<ListResponseDto<AlertDto>>;
  create(userId: string, dto: CreateAlertDto): Promise<AlertDto | null>;
  update(userId: string, alertId: string, dto: UpdateAlertDto): Promise<AlertDto | null>;
  delete(userId: string, alertId: string): Promise<DeletedAlertDto>;
}
