import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSnackBarModule
  ],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <mat-card-header>
          <mat-card-title>შესვლა</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form #loginForm="ngForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>ელ-ფოსტა</mat-label>
              <input matInput type="email" name="email" [(ngModel)]="email" required email>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>პაროლი</mat-label>
              <input matInput type="password" name="password" [(ngModel)]="password" required>
            </mat-form-field>

            <button mat-raised-button color="primary" type="submit" [disabled]="!loginForm.valid" class="full-width">
              შესვლა
            </button>
          </form>
        </mat-card-content>
        <mat-card-actions>
          <button mat-button color="primary" (click)="goToRegister()">რეგისტრაცია</button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .auth-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 80vh;
    }
    .auth-card {
      max-width: 400px;
      width: 100%;
      padding: 20px;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
  `]
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  onSubmit() {
    this.authService.login({ email: this.email, password: this.password })
      .subscribe({
        next: (resp: any) => {
          localStorage.setItem('token', resp.access_token);
          this.snackBar.open('წარმატებით შეხვედით სისტემაში', 'დახურვა', {
            duration: 3000
          });
          this.router.navigate(['/']);
        },
        error: (error) => {
          this.snackBar.open('შეცდომა! გთხოვთ შეამოწმოთ მონაცემები', 'დახურვა', {
            duration: 3000
          });
        }
      });
  }

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
