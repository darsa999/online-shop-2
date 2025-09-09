import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <div class="profile-container">
      <mat-card class="profile-card">
        <mat-card-header>
          <div mat-card-avatar>
            <mat-icon>account_circle</mat-icon>
          </div>
          <mat-card-title>{{ user?.firstName }} {{ user?.lastName }}</mat-card-title>
          <mat-card-subtitle>{{ user?.email }}</mat-card-subtitle>
        </mat-card-header>
        
        <mat-card-content>
          <div class="profile-info">
            <p><strong>მომხმარებლის ID:</strong> {{ user?.id }}</p>
            <p><strong>როლი:</strong> {{ user?.role }}</p>
            <p><strong>რეგისტრაციის თარიღი:</strong> {{ user?.createdAt | date }}</p>
            <p><strong>ბოლო განახლება:</strong> {{ user?.updatedAt | date }}</p>
          </div>
        </mat-card-content>

        <mat-card-actions>
          <button mat-button color="warn" (click)="logout()">გასვლა</button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .profile-container {
      display: flex;
      justify-content: center;
      padding: 20px;
    }
    .profile-card {
      max-width: 600px;
      width: 100%;
    }
    .profile-info {
      margin-top: 20px;
    }
    .profile-info p {
      margin: 10px 0;
    }
  `]
})
export class ProfileComponent implements OnInit {
  user: User | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(
      user => this.user = user
    );
  }

  logout() {
    this.authService.logout();
  }
}
