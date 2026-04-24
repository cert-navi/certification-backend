import { Body, Controller, Get, Patch } from "@nestjs/common";
import { UpdateProfileDto } from "./dto/update-profile.dto";
import { ProfileService } from "./profile.service";

@Controller("users/me/profile")
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  async findOne() {
    const item = await this.profileService.findOne();
    return { item };
  }

  @Patch()
  async update(@Body() dto: UpdateProfileDto) {
    const item = await this.profileService.update(dto);
    return { item };
  }
}
