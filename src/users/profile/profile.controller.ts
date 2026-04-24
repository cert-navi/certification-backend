import { Body, Controller, Get, Patch, UseGuards } from "@nestjs/common";
import { AuthenticatedUser } from "../../auth/auth.types";
import { CurrentUser } from "../../auth/current-user.decorator";
import { JwtAuthGuard } from "../../auth/jwt-auth.guard";
import { UpdateProfileDto } from "./dto/update-profile.dto";
import { ProfileService } from "./profile.service";

@Controller("users/me/profile")
@UseGuards(JwtAuthGuard)
export class ProfileController {
  constructor(private readonly profileService: ProfileService) {}

  @Get()
  async findOne(@CurrentUser() user: AuthenticatedUser) {
    const item = await this.profileService.findOne(user);
    return { item };
  }

  @Patch()
  async update(@Body() dto: UpdateProfileDto, @CurrentUser() user: AuthenticatedUser) {
    const item = await this.profileService.update(dto, user);
    return { item };
  }
}
