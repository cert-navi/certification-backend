export interface UserProfileDto {
  userId: string;
  major?: string;
  targetJob?: string;
  region?: string;
  alertEmail?: string;
  webPushEnabled: boolean;
  createdAt: string;
  updatedAt: string;
}
