import { Injectable } from '@angular/core';
import { TokenPayload } from '../models/auth.models';
import { AppConfig } from '../../app.config';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  private ACCESS_KEY = AppConfig.tokenKeys.access;

  saveAccessToken(token: string) {
    localStorage.setItem(this.ACCESS_KEY, token);
  }
  getAccessToken(): string | null {
    return localStorage.getItem(this.ACCESS_KEY);
  }

  clearTokens() {
    localStorage.removeItem(this.ACCESS_KEY);
  }

  parseToken(): TokenPayload | null {
    const token = this.getAccessToken();
    if (!token) return null;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        aud: payload[AppConfig.payload.aud],
        exp: payload[AppConfig.payload.exp],
        email: payload[AppConfig.payload.email],
        username: payload[AppConfig.payload.username],
        userId: payload[AppConfig.payload.userId],
        iss: payload[AppConfig.payload.iss],
        id: payload[AppConfig.payload.id],
      };
    } catch {
      return null;
    }
  }

  isTokenExpired(): boolean {
    const payload = this.parseToken();
    if (!payload) return true;
    return payload.exp < Date.now() / 1000;
  }

  getTokenExpirationDate(): Date | null {
    const payload = this.parseToken();
    if (!payload) return null;
    return new Date(payload.exp * 1000);
  }
}
