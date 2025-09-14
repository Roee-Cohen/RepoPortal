import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { environment } from '../../../environments/environment';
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

  constructor(private httpClient: HttpClient) {}

  TestMe() {
    console.log('Button clicked!');
    this.httpClient.get<User>(`${environment.authApiUrl}/me`).subscribe(
      (data) => {
        console.log(data);
        this.user = data;
      },
      (error) => {
        console.error(error);
      }
    );
  }

  userName(): string {
    return this.user?.userName || 'N/A';
  }

  userId(): string {
    return this.user?.userId || 'N/A';
  }
}
