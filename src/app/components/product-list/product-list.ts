import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Subscription } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';

import { ProductService, SearchOptions } from '../../services/product';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';
import { ProductFilterComponent } from '../product-filter/product-filter';

interface FilterOptions {
  category?: string[];
  brand?: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    ProductFilterComponent,
    MatPaginatorModule
  ],
  templateUrl: "./product-list.html",
  styleUrl: "./product-list.css"
})
export class ProductListComponent implements OnInit, OnDestroy {
  products: Product[] = [];
  searchTerm: string = '';
  currentFilters: FilterOptions = {};
  cartQuantities = new Map<string, number>();
  private cartSubscription: Subscription | undefined;

  totalProducts = 0;
  pageSize = 10;
  currentPage = 0;

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.cartSubscription = this.cartService.cart$.subscribe(cart => {
      this.cartQuantities.clear();
      if (cart && cart.products) {
        for (const item of cart.products) {
          this.cartQuantities.set(item.productId, item.quantity);
        }
      }
    });
  }

  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  loadProducts(): void {
    const pageIndexForApi = this.currentPage + 1;
    const hasFilters = this.searchTerm ||
                       (this.currentFilters.category && this.currentFilters.category.length > 0) ||
                       (this.currentFilters.brand && this.currentFilters.brand.length > 0) ||
                       this.currentFilters.minPrice ||
                       this.currentFilters.maxPrice ||
                       this.currentFilters.minRating;

    const observable = hasFilters
      ? this.productService.searchProducts({
          page_index: pageIndexForApi,
          page_size: this.pageSize,
          keywords: this.searchTerm,
          category_id: this.currentFilters.category,
          brand: this.currentFilters.brand,
          price_min: this.currentFilters.minPrice,
          price_max: this.currentFilters.maxPrice,
          rating: this.currentFilters.minRating
        })
      : this.productService.getProducts(pageIndexForApi, this.pageSize);

    observable.subscribe(response => {
      this.products = response.products;
      this.totalProducts = response.total;
    });
  }

  onPageChange(event: PageEvent): void {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadProducts();
  }

  applyFilters(filters: FilterOptions): void {
    this.currentFilters = filters;
    this.currentPage = 0;
    this.loadProducts();
  }

  onSearch(): void {
    this.currentPage = 0;
    this.loadProducts();
  }

  clearSearch(): void {
    this.searchTerm = '';
    this.currentPage = 0;
    this.loadProducts();
  }

  getStarRating(rating: number): string[] {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5 ? 1 : 0;
    const emptyStars = 5 - fullStars - halfStar;
    return Array(fullStars).fill('star').concat(Array(halfStar).fill('star_half')).concat(Array(emptyStars).fill('star_border'));
  }

  getQuantityInCart(productId: string): number {
    return this.cartQuantities.get(productId) || 0;
  }

  addToCart(productId: string): void {
    this.cartService.addToCart(productId, 1).subscribe();
  }

  increaseQuantity(productId: string): void {
    const currentQuantity = this.getQuantityInCart(productId);
    this.cartService.updateQuantity(productId, currentQuantity + 1).subscribe();
  }

  decreaseQuantity(productId: string): void {
    const currentQuantity = this.getQuantityInCart(productId);
    if (currentQuantity > 1) {
      this.cartService.updateQuantity(productId, currentQuantity - 1).subscribe();
    } else {
      this.cartService.removeFromCart(productId).subscribe();
    }
  }
}
