import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Min } from "class-validator";

const alertTypes = ["APPLICATION_OPEN", "APPLICATION_CLOSE", "EXAM_DATE", "RESULT_ANNOUNCEMENT"] as const;
const channels = ["WEB", "EMAIL"] as const;
const leadTimeUnits = ["MINUTE", "HOUR", "DAY"] as const;

export class CreateAlertDto {
  @IsString()
  certificationId!: string;

  @IsIn(alertTypes)
  alertType!: (typeof alertTypes)[number];

  @IsIn(channels)
  channel!: (typeof channels)[number];

  @IsInt()
  @Min(1)
  leadTimeValue!: number;

  @IsIn(leadTimeUnits)
  leadTimeUnit!: (typeof leadTimeUnits)[number];

  @IsOptional()
  @IsBoolean()
  enabled?: boolean;
}
