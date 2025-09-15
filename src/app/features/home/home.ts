import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { COMMON_IMPORTS } from '../../shared/common.imports';
import { RouterModule } from '@angular/router';
import { SignalRService } from '../../core/services/signalR.service';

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
    { label: 'Search', path: 'search', icon: 'assets/icons/search.svg' },
  ];

  constructor(private authService: AuthService, private signalRService: SignalRService) {
    this.username = this.authService.getUsername();
    this.signalRService.startConnection(this.authService.getToken());
  }

  logout() {
    this.authService.logout(this.authService.LOGOUT_MESSAGE);
  }
}
