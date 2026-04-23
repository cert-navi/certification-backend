import { IsIn, IsInt, IsOptional, IsString, Max, Min } from "class-validator";
import { Type } from "class-transformer";

const qualificationTypes = [
  "national_technical",
  "national_professional",
  "private",
  "accredited_private"
] as const;

const difficultyLevels = ["introductory", "intermediate", "advanced"] as const;
const sortOptions = ["relevance", "popular", "latest_schedule", "alphabetical"] as const;

export class SearchCertificationsDto {
  @IsOptional()
  @IsString()
  q?: string;

  @IsOptional()
  @IsIn(qualificationTypes)
  qualificationType?: (typeof qualificationTypes)[number];

  @IsOptional()
  @IsString()
  field?: string;

  @IsOptional()
  @IsIn(difficultyLevels)
  degreeOfDifficulty?: (typeof difficultyLevels)[number];

  @IsOptional()
  @IsIn(sortOptions)
  sort?: (typeof sortOptions)[number];

  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  page = 1;

  @Type(() => Number)
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(50)
  size = 20;
}
