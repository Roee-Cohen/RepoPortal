import { Component, signal } from '@angular/core';
import { SearchService } from '../../core/services/search.service';
import { Repo, RepoSearchResponse } from '../../core/models/repos.models';
import { COMMON_IMPORTS } from '../../shared/common.imports';
import { MaterialModule } from '../../shared/material.module';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-search',
  imports: [COMMON_IMPORTS, MaterialModule, MatProgressSpinnerModule, MatSelectModule],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search {
  queryValue = ''; // regular property
  repos = signal<Repo[]>([]);
  favorites = signal<Repo[]>([]);

  constructor(private searchService: SearchService) {
    this.loadFavorites();
  }

  doSearch() {
    if (!this.queryValue) return;
    this.searchService.searchRepos(this.queryValue).subscribe((res) => {
      this.repos.set(res.items);
    });
  }

  favorite(repo: Repo) {
    this.searchService.favoriteRepo(repo.repoId).subscribe(() => {
      repo.favorited = true;
      this.loadFavorites();
    });
  }

  removeFavorite(repo: Repo) {
    repo.favorited = false;
    this.favorites.set(this.favorites().filter((r) => r.repoId !== repo.repoId));
  }

  loadFavorites() {
    this.searchService.getFavorites().subscribe((res) => this.favorites.set(res));
  }
}
