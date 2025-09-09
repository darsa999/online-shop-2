import { Component, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatSliderModule } from '@angular/material/slider';
import { MatInputModule } from '@angular/material/input';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatCheckboxModule } from '@angular/material/checkbox';

import { ProductService } from '../../services/product';
import { Category } from '../../models/product.model';

interface FilterOptions {
  category?: string[];
  brand?: string[];
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
}

@Component({
  selector: 'app-product-filter',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatSelectModule,
    MatSliderModule,
    MatInputModule,
    MatExpansionModule,
    MatCheckboxModule
  ],
  templateUrl: './product-filter.html',
  styleUrls: ['./product-filter.css']
})
export class ProductFilterComponent implements OnInit {
  @Output() filterChange = new EventEmitter<FilterOptions>();

  categories: Category[] = [];
  brands: string[] = [];

  filters: FilterOptions = {
    category: [],
    brand: [],
    minPrice: undefined,
    maxPrice: undefined,
    minRating: 0
  };

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getCategories().subscribe(categories => {
      this.categories = categories;
    });

    this.productService.getBrands().subscribe(brands => {
      this.brands = brands;
    });
  }

  applyFilters() {
    this.filterChange.emit(this.filters);
  }

  onCategoryChange(event: any, categoryId: string) {
    if (event.checked) {
      this.filters.category?.push(categoryId);
    } else {
      this.filters.category = this.filters.category?.filter(id => id !== categoryId);
    }
    this.applyFilters();
  }

  onBrandChange(event: any, brand: string) {
    if (event.checked) {
      this.filters.brand?.push(brand);
    } else {
      this.filters.brand = this.filters.brand?.filter(b => b !== brand);
    }
    this.applyFilters();
  }
}
