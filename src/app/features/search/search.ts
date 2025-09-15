import { Component, signal } from '@angular/core';
import { SearchService } from '../../core/services/search.service';
import { Favorite, FavoriteDto, RepoAnalysis, RepoRo } from '../../core/models/repos.models';
import { COMMON_IMPORTS } from '../../shared/common.imports';
import { MaterialModule } from '../../shared/material.module';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { SignalRService } from '../../core/services/signalR.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatExpansionModule } from '@angular/material/expansion';
// import { TableFavorite } from '../../core/models/table-favorites.model';

@Component({
  selector: 'app-search',
  imports: [
    COMMON_IMPORTS,
    MaterialModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    MatTableModule,
    MatButtonModule,
    MatInputModule,
    MatCardModule,
    MatSelectModule,
    MatFormFieldModule,
    MatExpansionModule,
  ],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search {
  query = '';
  repos = signal<RepoRo[]>([]);
  favorites = signal<Favorite[]>([]);
  expandedElementId: string | null = null;

  repoColumns = ['repoId', 'name', 'owner', 'stars', 'updatedAt', 'action']; // DO NOT USE THIS
  favColumns = ['repoId', 'name', 'owner', 'stars', 'updatedAt', 'analysisState', 'action'];
  favColumnsWithExpand = [...this.favColumns, 'expand'];
  analysisColumns = [
    'license',
    'primaryLanguage',
    'readmeLength',
    'openIssues',
    'forks',
    'starsSnapshot',
    'activityDays',
    'defaultBranch',
    'healthScore',
    'analyzedAt',
  ];

  constructor(private searchService: SearchService, private signalRService: SignalRService) {}

  ngOnInit() {
    this.loadFavorites();
  }

  toggle(element: Favorite) {
    console.log('Toggling element:', element);
    this.expandedElementId = this.isExpanded(element) ? null : element.repoId;
    console.log(element, this.expandedElementId);
  }

  isExpanded(element: Favorite) {
    return this.expandedElementId === element.repoId;
  }

  loadFavorites() {
    this.searchService.getFavorites().subscribe((res) => {
      console.log('Loaded favorites:', res);
      this.favorites.set(res.map((fav) => ({ ...fav, isExpanded: false })));
    });
  }

  onSearch() {
    if (!this.query.trim()) return;
    this.searchService.searchRepos(this.query).subscribe((res) => this.repos.set(res.items));
  }

  isFavorite(repoId: string): boolean {
    return this.favorites().some((f) => f.repoId === repoId);
  }

  addFavorite(repo: RepoRo) {
    const dto: FavoriteDto = {
      repoId: repo.repoId,
      name: repo.name,
      owner: repo.owner,
      stars: repo.stars,
      updatedAt: repo.updatedAt,
    };

    this.searchService.favoriteRepo(dto).subscribe(() => {
      this.favorites.update((favs) => [...favs, { ...dto, analysisState: 'pending' } as Favorite]);
    });
  }

  removeFavorite(repoId: string) {
    this.searchService.removeFavorite(repoId).subscribe(() => {
      this.favorites.update((favs) => favs.filter((f) => f.repoId !== repoId));
    });
  }

  getAnalysisKeys(fav: Favorite): (keyof RepoAnalysis)[] {
    return fav.analysis ? (Object.keys(fav.analysis) as (keyof RepoAnalysis)[]) : [];
  }
  // getAnalysisKeys(fav: Favorite): string[] {
  //   const a = fav.analysis ? Object.keys(fav.analysis) : [];
  //   return a;
  // }
}
