export interface AuthUserDto {
  id: string;
  email?: string;
  displayName?: string;
  createdAt: string;
}

export interface AuthSessionDto {
  user: AuthUserDto;
  accessToken: string;
}
