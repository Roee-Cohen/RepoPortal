import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { COMMON_IMPORTS } from '../../shared/common.imports';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [COMMON_IMPORTS, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  username: string = '';
  pages: { label: string; path: string }[] = [];

  navItems = [
    { label: 'About', path: 'about', icon: 'assets/icons/about.svg' },
    { label: 'Search', path: 'search', icon: 'assets/icons/live.svg' },
  ];

  constructor(private authService: AuthService) {
    this.username = this.authService.getUsername();
  }

  logout() {
    this.authService.logout(this.authService.LOGOUT_MESSAGE);
  }
}
