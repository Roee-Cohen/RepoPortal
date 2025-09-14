import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { appRouter } from './app/app.routes';
import { provideHttpClient, HTTP_INTERCEPTORS, withInterceptorsFromDi } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AuthInterceptor } from './app/core/interceptors/auth.interceptor';
import { importProvidersFrom } from '@angular/core';

bootstrapApplication(App, {
  providers: [
    appRouter,
    importProvidersFrom(BrowserAnimationsModule), // Angular Material animations
    provideHttpClient(withInterceptorsFromDi()),
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true }, // attach access token
  ],
});
