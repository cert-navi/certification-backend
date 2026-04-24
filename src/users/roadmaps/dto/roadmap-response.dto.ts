export interface RoadmapStepDto {
  id: string;
  position: number;
  title: string;
  description?: string;
  expectedPeriod?: string;
  certificationNames: string[];
  reasons: string[];
  warnings: string[];
}

export interface RoadmapDto {
  id: string;
  userId: string;
  title: string;
  summary: string;
  major?: string;
  targetJob?: string;
  experienceLevel?: string;
  availablePeriod?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  steps: RoadmapStepDto[];
}

export interface DeletedRoadmapDto {
  roadmapId: string;
  deleted: boolean;
}
