import { Component } from '@angular/core';
import { MaterialModule } from '../../shared/material.module';
import { AuthService } from '../../core/services/auth.service';
import { Router, RouterModule } from '@angular/router';
import { COMMON_IMPORTS } from '../../shared/common.imports';
import { RegisterRequest } from '../../core/models/auth.models';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [COMMON_IMPORTS, MaterialModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss'],
})
export class Register {
  email = '';
  username = '';
  password = '';
  confirmPassword = '';
  hidePassword = true;
  hideConfirmPassword = true;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    const credentials: RegisterRequest = {
      username: this.username,
      email: this.email,
      password: this.password,
    };

    this.auth.register(credentials).subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => (this.error = 'Registration failed'),
    });
  }
}
