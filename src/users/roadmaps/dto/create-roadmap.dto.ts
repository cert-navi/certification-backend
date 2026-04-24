import { Type } from "class-transformer";
import { IsArray, IsInt, IsOptional, IsString, Min, ValidateNested } from "class-validator";

export class CreateRoadmapStepDto {
  @IsInt()
  @Min(1)
  position!: number;

  @IsString()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  expectedPeriod?: string;

  @IsArray()
  @IsString({ each: true })
  certificationNames!: string[];

  @IsArray()
  @IsString({ each: true })
  reasons!: string[];

  @IsArray()
  @IsString({ each: true })
  warnings!: string[];
}

export class CreateRoadmapDto {
  @IsString()
  title!: string;

  @IsString()
  summary!: string;

  @IsOptional()
  @IsString()
  major?: string;

  @IsOptional()
  @IsString()
  targetJob?: string;

  @IsOptional()
  @IsString()
  experienceLevel?: string;

  @IsOptional()
  @IsString()
  availablePeriod?: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateRoadmapStepDto)
  steps!: CreateRoadmapStepDto[];
}
