import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { AuthenticatedUser } from "./auth.types";
import { AuthService } from "./auth.service";
import { CurrentUser } from "./current-user.decorator";
import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { JwtAuthGuard } from "./jwt-auth.guard";

@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  async register(@Body() dto: RegisterDto) {
    const item = await this.authService.register(dto);
    return { item };
  }

  @Post("login")
  async login(@Body() dto: LoginDto) {
    const item = await this.authService.login(dto);
    return { item };
  }

  @Get("me")
  @UseGuards(JwtAuthGuard)
  async me(@CurrentUser() user: AuthenticatedUser) {
    const item = {
      user: await this.authService.findMe(user.id)
    };
    return { item };
  }

  @Post("logout")
  logout() {
    return { item: this.authService.logout() };
  }
}
