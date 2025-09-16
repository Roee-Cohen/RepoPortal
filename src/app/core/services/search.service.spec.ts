import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { SearchService } from './search.service';
import { environment } from '../../../environments/environment';
import { FavoriteDto, Favorite, RepoSearchResponse } from '../models/repos.models';

describe('SearchService', () => {
  let service: SearchService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [SearchService],
    });
    service = TestBed.inject(SearchService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('should call searchRepos with query', () => {
    const mockResponse: RepoSearchResponse = {
      items: [
        {
          repoId: '123',
          name: 'Repo1',
          owner: 'User1',
          stars: 42,
          htmlUrl: 'http://github.com/repo1',
          updatedAt: '2025-09-16',
        },
      ],
    };

    service.searchRepos('repo1').subscribe((res) => {
      expect(res.items.length).toBe(1);
      expect(res.items[0].name).toBe('Repo1');
    });

    const req = http.expectOne(`${environment.repoApiUrl}?q=repo1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should call getFavorites', () => {
    const mockFavorites: Favorite[] = [
      {
        repoId: '123',
        name: 'Repo1',
        owner: 'User1',
        stars: 42,
        updatedAt: '2025-09-16',
        id: '1',
        userId: 'u1',
        analysisState: 'pending',
      },
    ];

    service.getFavorites().subscribe((favs) => {
      console.log(favs);
      expect(favs.length).toBe(1);
      //   expect(favs[0].repoId).toBe('123');
    });

    const req = http.expectOne(environment.favoritesApiUrl);
    expect(req.request.method).toBe('GET');
    req.flush(mockFavorites);
  });

  it('should call favoriteRepo', () => {
    const dto: FavoriteDto = {
      repoId: '123',
      name: 'Repo1',
      owner: 'User1',
      stars: 42,
      updatedAt: '2025-09-16',
    };

    service.favoriteRepo(dto).subscribe((res) => {
      expect(res).toBeNull(); // since it returns void
    });

    const req = http.expectOne(environment.favoritesApiUrl);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(dto);
    req.flush(null);
  });

  it('should call removeFavorite', () => {
    const repoId = '123';

    service.removeFavorite(repoId).subscribe((res) => {
      expect(res).toBeNull(); // returns void
    });

    const req = http.expectOne(`${environment.favoritesApiUrl}/${repoId}`);
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });
});
