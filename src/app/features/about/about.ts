import { Component } from '@angular/core';
import { User } from '../../core/models/auth.models';
import { COMMON_IMPORTS } from '../../shared/common.imports';

@Component({
  selector: 'app-about',
  imports: [COMMON_IMPORTS],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  user: User | null = null;

  constructor() {}

  userName(): string {
    return this.user?.userName || 'N/A';
  }

  userId(): string {
    return this.user?.userId || 'N/A';
  }
}
