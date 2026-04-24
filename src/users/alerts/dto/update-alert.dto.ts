import { IsBoolean, IsIn, IsInt, IsOptional, Min } from "class-validator";

const alertTypes = ["APPLICATION_OPEN", "APPLICATION_CLOSE", "EXAM_DATE", "RESULT_ANNOUNCEMENT"] as const;
const channels = ["WEB", "EMAIL"] as const;
const leadTimeUnits = ["MINUTE", "HOUR", "DAY"] as const;

export class UpdateAlertDto {
  @IsOptional()
  @IsIn(alertTypes)
  alertType?: (typeof alertTypes)[number];

  @IsOptional()
  @IsIn(channels)
  channel?: (typeof channels)[number];

  @IsOptional()
  @IsInt()
  @Min(1)
  leadTimeValue?: number;

  @IsOptional()
  @IsIn(leadTimeUnits)
  leadTimeUnit?: (typeof leadTimeUnits)[number];

  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}
