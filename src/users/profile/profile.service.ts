import { Inject, Injectable } from "@nestjs/common";
import { CurrentUserService } from "../current-user.service";
import { UpdateProfileDto } from "./dto/update-profile.dto";
import { PROFILE_REPOSITORY, ProfileRepository } from "./repositories/profile.repository";

@Injectable()
export class ProfileService {
  constructor(
    private readonly currentUserService: CurrentUserService,
    @Inject(PROFILE_REPOSITORY)
    private readonly profileRepository: ProfileRepository
  ) {}

  findOne() {
    return this.profileRepository.findOne(this.currentUserService.getCurrentUserId());
  }

  update(dto: UpdateProfileDto) {
    return this.profileRepository.update(this.currentUserService.getCurrentUserId(), dto);
  }
}
