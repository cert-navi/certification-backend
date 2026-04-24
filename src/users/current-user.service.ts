import { Injectable } from "@nestjs/common";

export const DEFAULT_DEMO_USER_ID = "demo-user";

@Injectable()
export class CurrentUserService {
  getCurrentUserId() {
    return process.env.DEV_CURRENT_USER_ID ?? DEFAULT_DEMO_USER_ID;
  }
}
