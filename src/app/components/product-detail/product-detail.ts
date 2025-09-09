import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatTabsModule } from '@angular/material/tabs';
import { MatDialogModule, MatDialog, MatDialogActions, MatDialogContent, MatDialogTitle } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-rating-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions
  ],
  template: `
    <h2 mat-dialog-title>შეაფასეთ პროდუქტი</h2>
    <mat-dialog-content>
      <div class="rating-stars">
        @for (star of [1,2,3,4,5]; track star) {
          <span class="star" [class.filled]="star <= rating" (click)="setRating(star)">★</span>
        }
      </div>
      <mat-form-field appearance="outline" class="fullwidth">
        <mat-label>სახელი და გვარი</mat-label>
        <input matInput [(ngModel)]="reviewerName" required>
      </mat-form-field>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="cancel()">გაუქმება</button>
      <button mat-raised-button color="primary" [disabled]="!isValid()" (click)="submit()">შეფასება</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .rating-stars {
      display: flex;
      justify-content: center;
      gap: 8px;
      margin: 20px 0;
    }
    .star {
      font-size: 24px;
      cursor: pointer;
      color: #ddd;
    }
    .star.filled {
      color: gold;
    }
    .fullwidth {
      width: 100%;
    }
  `]
})
export class RatingDialogComponent {
  rating: number = 0;
  reviewerName: string = '';

  setRating(value: number): void {
    this.rating = value;
  }

  isValid(): boolean {
    return this.rating > 0 && this.reviewerName.trim().length > 0;
  }

  cancel(): void {
    this.dialog.closeAll();
  }

  submit(): void {
    if (this.isValid()) {
      this.dialog.closeAll();
    }
  }

  constructor(private dialog: MatDialog) {}
}

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatTabsModule,
    MatDialogModule,
    MatIconModule,
    MatListModule,
    MatSnackBarModule
  ],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css']
})
export class ProductDetailComponent implements OnInit, OnDestroy {
  product: Product | null = null;
  reviews: Array<{ name: string; rating: number; date: Date }> = [];
  quantityInCart = 0;
  private cartSubscription: Subscription | undefined;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private dialog: MatDialog,
    private cartService: CartService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.productService.getProduct(id).subscribe(product => {
        this.product = product;
        this.subscribeToCart();
      });
    });
  }

  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  subscribeToCart(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
    this.cartSubscription = this.cartService.cart$.subscribe(cart => {
      if (cart && this.product) {
        const itemInCart = cart.products.find(item => item.productId === this.product?._id);
        this.quantityInCart = itemInCart ? itemInCart.quantity : 0;
      } else {
        this.quantityInCart = 0;
      }
    });
  }

  getStars(rating: number): string[] {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    return Array(fullStars).fill('star').concat(Array(halfStar).fill('star_half')).concat(Array(emptyStars).fill('star_border'));
  }

  addToCart(): void {
    if (!this.product) return;
    this.cartService.addToCart(this.product._id).subscribe(() => {
      this.showSuccess('პროდუქტი დაემატა კალათაში');
    });
  }

  increaseQuantity(): void {
    if (!this.product) return;
    this.cartService.updateQuantity(this.product._id, this.quantityInCart + 1).subscribe();
  }

  decreaseQuantity(): void {
    if (!this.product) return;
    if (this.quantityInCart > 1) {
      this.cartService.updateQuantity(this.product._id, this.quantityInCart - 1).subscribe();
    } else {
      this.cartService.removeFromCart(this.product._id).subscribe(() => {
        this.showSuccess('პროდუქტი წაიშალა კალათიდან');
      });
    }
  }

  openRatingDialog(): void {
    const dialogRef = this.dialog.open(RatingDialogComponent, {
      width: '400px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.reviews.unshift({
          name: result.reviewerName,
          rating: result.rating,
          date: new Date()
        });
      }
    });
  }

  private showSuccess(message: string): void {
    this.snackBar.open(message, 'დახურვა', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }
}
