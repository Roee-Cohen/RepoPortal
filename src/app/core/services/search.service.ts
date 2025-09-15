import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RepoSearchResponse, FavoriteDto, Favorite } from '../models/repos.models';

@Injectable({ providedIn: 'root' })
export class SearchService {
  constructor(private http: HttpClient) {}

  searchRepos(query: string): Observable<RepoSearchResponse> {
    return this.http.get<RepoSearchResponse>(`${environment.repoApiUrl}?q=${query}`);
  }

  getFavorites(): Observable<Favorite[]> {
    return this.http.get<Favorite[]>(`${environment.favoritesApiUrl}`);
  }

  favoriteRepo(repoDto: FavoriteDto): Observable<void> {
    return this.http.post<void>(`${environment.favoritesApiUrl}`, repoDto);
  }
  removeFavorite(repoId: string): Observable<void> {
    return this.http.delete<void>(`${environment.favoritesApiUrl}/${repoId}`);
  }
}
