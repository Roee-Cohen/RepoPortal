export interface Favorite {
  id: string;
  repoId: string;
  name: string;
  owner: string;
  stars: number;
  updatedAt: string;
  userId: string;
  analysisState: string;
  analysis?: RepoAnalysis;
  analysisId?: string;
}

export interface FavoriteDto {
  repoId: string;
  name: string;
  owner: string;
  stars: number;
  updatedAt: string;
}

export interface RepoAnalysis {
  id: string;
  userId: string;
  repoId: string;
  owner: string;
  name: string;
  licenseSpdxId: string;
  topics: string[];
  primaryLanguage: string;
  readmeLength: number;
  openIssues: number;
  forks: number;
  starsSnapshot: number;
  activityDays: number;
  defaultBranch: string;
  healthScore: number;
  analyzedAt: Date;
}

export interface RepoRo {
  repoId: string;
  name: string;
  owner: string;
  stars: number;
  htmlUrl: string;
  updatedAt: string;
}

export interface RepoSearchResponse {
  items: RepoRo[];
}
