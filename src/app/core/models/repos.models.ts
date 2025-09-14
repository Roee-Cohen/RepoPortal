export interface Repo {
  repoId: string;
  name: string;
  owner: string;
  stars: number;
  htmlUrl: string;
  updatedAt?: string;
  favorited?: boolean;
  analysisState?: 'pending' | 'ready';
  analysisData?: any;
}

export interface RepoSearchResponse {
  items: Repo[];
}
