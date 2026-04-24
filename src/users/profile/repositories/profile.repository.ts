import { UserProfileDto } from "../dto/profile-response.dto";
import { UpdateProfileDto } from "../dto/update-profile.dto";

export const PROFILE_REPOSITORY = Symbol("PROFILE_REPOSITORY");

export interface ProfileRepository {
  findOne(userId: string): Promise<UserProfileDto>;
  update(userId: string, dto: UpdateProfileDto): Promise<UserProfileDto>;
}
