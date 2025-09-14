import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RepoSearchResponse, Repo } from '../models/repos.models';

@Injectable({ providedIn: 'root' })
export class SearchService {
  constructor(private http: HttpClient) {}

  searchRepos(query: string): Observable<RepoSearchResponse> {
    return this.http.get<RepoSearchResponse>(`${environment.repoApiUrl}?q=${query}`);
  }

  getFavorites(): Observable<Repo[]> {
    return this.http.get<Repo[]>(`${environment.repoApiUrl}/favorites`);
  }

  favoriteRepo(repoId: string): Observable<void> {
    return this.http.post<void>(`${environment.repoApiUrl}/favorites`, { repoId });
  }

  getAnalysis(repoId: string): Observable<any> {
    return this.http.get<any>(`${environment.repoApiUrl}/favorites/${repoId}/analysis`);
  }
}
