export interface AuthenticatedUser {
  id: string;
  email?: string;
  displayName?: string;
}

export interface JwtPayload {
  sub: string;
  email?: string;
  displayName?: string;
}

export interface RequestWithUser {
  headers?: {
    authorization?: string;
  };
  user?: AuthenticatedUser;
}
