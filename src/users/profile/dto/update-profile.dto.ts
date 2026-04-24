import { IsBoolean, IsEmail, IsOptional, IsString } from "class-validator";

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  major?: string;

  @IsOptional()
  @IsString()
  targetJob?: string;

  @IsOptional()
  @IsString()
  region?: string;

  @IsOptional()
  @IsEmail()
  alertEmail?: string;

  @IsOptional()
  @IsBoolean()
  webPushEnabled?: boolean;
}
