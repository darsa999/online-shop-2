import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../services/auth.service';
import { RegisterRequest } from '../../models/user.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatSnackBarModule,
    MatSelectModule
  ],
  template: `
    <div class="auth-container">
      <mat-card class="auth-card">
        <mat-card-header>
          <mat-card-title>რეგისტრაცია</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form #registerForm="ngForm" (ngSubmit)="onSubmit()">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>სახელი</mat-label>
              <input matInput name="firstName" [(ngModel)]="registerData.firstName" required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>გვარი</mat-label>
              <input matInput name="lastName" [(ngModel)]="registerData.lastName" required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>ასაკი</mat-label>
              <input matInput type="number" name="age" [(ngModel)]="registerData.age" required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>ელ-ფოსტა</mat-label>
              <input matInput type="email" name="email" [(ngModel)]="registerData.email" required email>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>პაროლი</mat-label>
              <input matInput type="password" name="password" [(ngModel)]="registerData.password" required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>მისამართი</mat-label>
              <input matInput name="address" [(ngModel)]="registerData.address" required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>ტელეფონი</mat-label>
              <input matInput name="phone" [(ngModel)]="registerData.phone" required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>საფოსტო ინდექსი</mat-label>
              <input matInput name="zipcode" [(ngModel)]="registerData.zipcode" required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>ავატარის URL</mat-label>
              <input matInput name="avatar" [(ngModel)]="registerData.avatar">
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>სქესი</mat-label>
              <mat-select name="gender" [(ngModel)]="registerData.gender" required>
                <mat-option value="MALE">მამრობითი</mat-option>
                <mat-option value="FAMALE">მდედრობითი</mat-option>
              </mat-select>
            </mat-form-field>

            <button mat-raised-button color="primary" type="submit" 
                    [disabled]="!registerForm.valid" class="full-width">
              რეგისტრაცია
            </button>
          </form>
        </mat-card-content>
        <mat-card-actions>
          <button mat-button color="primary" (click)="goToLogin()">
            უკვე გაქვთ ანგარიში? შესვლა
          </button>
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
      padding: 20px;
    }
    .auth-card {
      max-width: 500px;
      width: 100%;
      padding: 20px;
    }
    .full-width {
      width: 100%;
      margin-bottom: 16px;
    }
  `]
})
export class RegisterComponent {
  registerData: RegisterRequest = {
    firstName: '',
    lastName: '',
    age: 0,
    email: '',
    password: '',
    address: '',
    phone: '',
    zipcode: '',
    avatar: '',
    gender: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  onSubmit() {
    this.authService.register(this.registerData).subscribe({
      next: () => {
        this.snackBar.open('რეგისტრაცია წარმატებით დასრულდა', 'დახურვა', {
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

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
