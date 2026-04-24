import { Injectable, UnauthorizedException } from "@nestjs/common";
import { AuthenticatedUser } from "../auth/auth.types";

export const DEFAULT_DEMO_USER_ID = "demo-user";

@Injectable()
export class CurrentUserService {
  getCurrentUserId(user?: AuthenticatedUser | null) {
    if (user?.id) {
      return user.id;
    }

    if (process.env.DEV_AUTH_BYPASS === "true") {
      return process.env.DEV_CURRENT_USER_ID ?? DEFAULT_DEMO_USER_ID;
    }

    throw new UnauthorizedException("Authentication required");
  }
}
