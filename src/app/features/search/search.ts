import { Component, signal } from '@angular/core';
import { SearchService } from '../../core/services/search.service';
import { Favorite, FavoriteDto, RepoAnalysis, RepoRo } from '../../core/models/repos.models';
import { COMMON_IMPORTS } from '../../shared/common.imports';
import { MaterialModule } from '../../shared/material.module';
import { SignalRService } from '../../core/services/signalR.service';
import { MatTableModule } from '@angular/material/table';
import { Subscription } from 'rxjs';
import { NotificationService } from '../../core/services/notification.service';

@Component({
  selector: 'app-search',
  imports: [COMMON_IMPORTS, MaterialModule, MatTableModule],
  templateUrl: './search.html',
  styleUrl: './search.scss',
})
export class Search {
  private repoSub?: Subscription;
  query = '';
  repos = signal<RepoRo[]>([]);
  favorites = signal<Favorite[]>([]);
  expandedElementId: string | null = null;

  repoColumns = ['repoId', 'name', 'owner', 'stars', 'updatedAt', 'action']; // DO NOT USE THIS
  favColumns = ['repoId', 'name', 'owner', 'stars', 'updatedAt', 'analysisState'];
  favColumnsWithExpand = [...this.favColumns, 'remove', 'expand'];

  constructor(
    private searchService: SearchService,
    private signalRService: SignalRService,
    private notificationService: NotificationService
  ) {}

  ngOnInit() {
    this.loadFavorites();

    this.repoSub = this.signalRService.repoUpdate$.subscribe((repo) => {
      this.notificationService.show(`Analysis ready for ${repo.name}`);
      this.favorites.update((list) =>
        list.map((fav) =>
          fav.repoId === repo.repoId ? { ...fav, analysisState: 'ready', analysis: repo } : fav
        )
      );
    });
  }

  toggle(element: Favorite) {
    if (element.analysisState !== 'ready') return;
    this.expandedElementId = this.isExpanded(element) ? null : element.repoId;
  }

  isExpanded(element: Favorite) {
    return this.expandedElementId === element.repoId;
  }

  loadFavorites() {
    this.searchService.getFavorites().subscribe((res) => {
      this.favorites.set(res);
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

  ngOnDestroy(): void {
    this.repoSub?.unsubscribe();
  }
}
