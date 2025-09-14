import { provideRouter, Route } from '@angular/router';
import { Login } from './features/login/login';
import { Register } from './features/register/register';
import { Home } from './features/home/home';
import { AuthGuard } from './core/guards/auth.guard';
import { About } from './features/about/about';
import { Search } from './features/search/search';

const routes: Route[] = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  {
    path: 'home',
    component: Home,
    canActivate: [AuthGuard],
    children: [
      { path: 'about', component: About },
      { path: 'search', component: Search },
      { path: '', redirectTo: 'about', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: 'home/about' },
];

export const appRouter = provideRouter(routes);
