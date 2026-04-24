import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { DEFAULT_DEMO_USER_ID } from "../users/current-user.service";
import { JwtPayload, RequestWithUser } from "./auth.types";

function isDevAuthBypassEnabled() {
  return process.env.DEV_AUTH_BYPASS === "true";
}

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new UnauthorizedException("JWT secret is not configured");
  }

  return secret;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const authorization = request.headers?.authorization;

    if (!authorization && isDevAuthBypassEnabled()) {
      request.user = {
        id: process.env.DEV_CURRENT_USER_ID ?? DEFAULT_DEMO_USER_ID,
        email: "demo@certnavi.kr",
        displayName: "데모 사용자"
      };
      return true;
    }

    const token = this.extractBearerToken(authorization);

    if (!token) {
      throw new UnauthorizedException("Authentication required");
    }

    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: getJwtSecret()
      });

      request.user = {
        id: payload.sub,
        email: payload.email,
        displayName: payload.displayName
      };

      return true;
    } catch {
      throw new UnauthorizedException("Authentication required");
    }
  }

  private extractBearerToken(authorization?: string) {
    if (!authorization) {
      return null;
    }

    const [scheme, token] = authorization.split(" ");
    return scheme === "Bearer" && token ? token : null;
  }
}
