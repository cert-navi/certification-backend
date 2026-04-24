export type AlertTypeDto = "APPLICATION_OPEN" | "APPLICATION_CLOSE" | "EXAM_DATE" | "RESULT_ANNOUNCEMENT";
export type AlertChannelDto = "WEB" | "EMAIL";
export type LeadTimeUnitDto = "MINUTE" | "HOUR" | "DAY";

export interface AlertDto {
  id: string;
  certificationId: string;
  certificationName: string;
  alertType: AlertTypeDto;
  alertTypeLabel: string;
  channel: AlertChannelDto;
  channelLabel: string;
  leadTimeValue: number;
  leadTimeUnit: LeadTimeUnitDto;
  leadTimeLabel: string;
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DeletedAlertDto {
  alertId: string;
  deleted: boolean;
}
