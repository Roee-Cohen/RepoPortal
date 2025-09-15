import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs';
import { TokenStorageService } from './token-storage.service';
import { environment } from '../../../environments/environment';
import { NotificationService } from './notification.service';
import { Router } from '@angular/router';
import { LoginRequest, LoginResponse, RegisterRequest } from '../models/auth.models';
import { SignalRService } from './signalR.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly TOKEN_EXPIRED = 'Session expired. Please log in again.';
  readonly LOGOUT_MESSAGE = 'You have been logged out.';
  readonly REDIRECT_MESSAGE = 'Redirecting to entry page.';
  readonly ANALYSIS_COMPLETE = 'Analysis complete. You can view the results in the Analysis tab.';

  constructor(
    private http: HttpClient,
    private tokenService: TokenStorageService,
    private notificationService: NotificationService,
    private signalRService: SignalRService,
    private router: Router
  ) {}

  login(credentials: LoginRequest) {
    return this.http.post<LoginResponse>(`${environment.authApiUrl}/login`, credentials).pipe(
      tap((res) => {
        this.tokenService.saveAccessToken(res.token);
      })
    );
  }

  register(data: RegisterRequest) {
    return this.http.post(`${environment.authApiUrl}/register`, data);
  }

  logout(message: string) {
    this.signalRService.stopConnection(); // stop SignalR
    this.tokenService.clearTokens();
    this.notificationService.show(message);
    this.router.navigate(['/login']);
  }

  get currentUser() {
    return this.tokenService.parseToken();
  }

  isTokenValid() {
    return !this.tokenService.isTokenExpired();
  }

  getUsername(): string {
    const user = this.currentUser;
    return user?.username ?? '';
  }

  getToken(): string {
    return this.tokenService.getAccessToken() ?? '';
  }
}
