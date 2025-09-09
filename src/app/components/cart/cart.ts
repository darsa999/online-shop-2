import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CartService } from '../../services/cart.service';
import { CartProduct } from '../../models/cart.model';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatBadgeModule,
    MatSnackBarModule
  ],
  template: `
    <div class="cart-container">
      @if (cart$ | async; as cart) {
        @if (cart.products.length > 0) {
          <mat-card class="cart-card">
            <mat-card-header>
              <mat-card-title>ჩემი კალათა</mat-card-title>
              <mat-card-subtitle>{{ cart.products.length }} პროდუქტი</mat-card-subtitle>
            </mat-card-header>

            <mat-card-content>
              @for (product of cart.products; track product.productId) {
                <div class="cart-item">
                  <img [src]="product.image" [alt]="product.title" class="product-image">
                  <div class="product-info">
                    <h3>{{ product.title }}</h3>
                    <p class="price">{{ product.price | currency }}</p>
                  </div>
                  <div class="quantity-controls">
                    <button mat-icon-button (click)="decreaseQuantity(product)">
                      <mat-icon>remove</mat-icon>
                    </button>
                    <span class="quantity">{{ product.quantity }}</span>
                    <button mat-icon-button (click)="increaseQuantity(product)">
                      <mat-icon>add</mat-icon>
                    </button>
                  </div>
                  <button mat-icon-button color="warn" (click)="removeItem(product)">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              }
            </mat-card-content>

            <mat-card-actions>
              <div class="cart-summary">
                <p class="total">ჯამური თანხა: {{ cart.total.price.current | currency }}</p>
                <div class="action-buttons">
                  <button mat-raised-button color="warn" (click)="clearCart()">
                    კალათის გასუფთავება
                  </button>
                  <button mat-raised-button color="primary" (click)="checkout()">
                    შეკვეთის გაფორმება
                  </button>
                </div>
              </div>
            </mat-card-actions>
          </mat-card>
        } @else {
          <mat-card class="empty-cart">
            <mat-card-content>
              <mat-icon class="empty-cart-icon">shopping_cart</mat-icon>
              <p>თქვენი კალათა ცარიელია</p>
              <button mat-raised-button color="primary" routerLink="/products">
                პროდუქტების დათვალიერება
              </button>
            </mat-card-content>
          </mat-card>
        }
      }
    </div>
  `,
  styles: [`
    .cart-container {
      padding: 20px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .cart-card {
      margin-bottom: 20px;
    }
    .cart-item {
      display: flex;
      align-items: center;
      padding: 20px;
      border-bottom: 1px solid #eee;
      gap: 20px;
    }
    .product-image {
      width: 100px;
      height: 100px;
      object-fit: contain;
    }
    .product-info {
      flex: 1;
    }
    .product-info h3 {
      margin: 0 0 10px 0;
    }
    .price {
      color: #1976d2;
      font-weight: bold;
      font-size: 1.2em;
      margin: 0;
    }
    .quantity-controls {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .quantity {
      font-size: 1.2em;
      min-width: 30px;
      text-align: center;
    }
    .cart-summary {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px;
    }
    .total {
      font-size: 1.5em;
      font-weight: bold;
      margin: 0;
    }
    .action-buttons {
      display: flex;
      gap: 10px;
    }
    .empty-cart {
      text-align: center;
      padding: 40px;
    }
    .empty-cart-icon {
      font-size: 64px;
      height: 64px;
      width: 64px;
      color: #888;
      margin-bottom: 20px;
    }
  `]
})
export class CartComponent implements OnInit {
  private cartService = inject(CartService);
  cart$ = this.cartService.cart$;

  constructor(
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.cartService.getCart().subscribe();
  }

  increaseQuantity(product: CartProduct): void {
    this.cartService.updateQuantity(product.productId, product.quantity + 1).subscribe({
      next: () => this.cartService.getCart().subscribe(),
      error: () => this.showError('რაოდენობის განახლება ვერ მოხერხდა')
    });
  }

  decreaseQuantity(product: CartProduct): void {
    if (product.quantity > 1) {
      this.cartService.updateQuantity(product.productId, product.quantity - 1).subscribe({
        next: () => this.cartService.getCart().subscribe(),
        error: () => this.showError('რაოდენობის განახლება ვერ მოხერხდა')
      });
    } else {
      this.removeItem(product);
    }
  }

  removeItem(product: CartProduct): void {
    this.cartService.removeFromCart(product.productId).subscribe({
      next: () => {
        this.cartService.getCart().subscribe();
        this.showSuccess('პროდუქტი წაიშალა კალათიდან');
      },
      error: () => this.showError('პროდუქტის წაშლა ვერ მოხერხდა')
    });
  }

  clearCart(): void {
    this.cartService.clearCart().subscribe({
      next: () => {
        this.cartService.getCart().subscribe();
        this.showSuccess('კალათა გასუფთავდა');
      },
      error: () => this.showError('კალათის გასუფთავება ვერ მოხერხდა')
    });
  }

  checkout(): void {
    this.showInfo('შეკვეთის გაფორმების ფუნქციონალი მალე დაემატება');
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'დახურვა', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'დახურვა', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['error-snackbar']
    });
  }

  private showInfo(message: string): void {
    this.snackBar.open(message, 'დახურვა', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }
}
