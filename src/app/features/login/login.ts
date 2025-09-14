import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { MaterialModule } from '../../shared/material.module';
import { COMMON_IMPORTS } from '../../shared/common.imports';
import { LoginRequest } from '../../core/models/auth.models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [COMMON_IMPORTS, MaterialModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
})
export class Login {
  username = '';
  password = '';
  hidePassword = true;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    const credentials: LoginRequest = {
      username: this.username,
      password: this.password,
    };
    this.auth.login(credentials).subscribe({
      next: () => this.router.navigate(['/home']),
      error: () => (this.error = 'Invalid credentials'),
    });
  }
}
