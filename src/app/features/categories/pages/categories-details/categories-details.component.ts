import { Product } from './../../../../core/models/product.interface';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../../../core/services/category.service';
import { SharedBgComponent } from '../../../../shared/ui/shared-bg/shared-bg.component';
import { ProductService } from '../../../../core/services/product.service';
import { SharedCardComponent } from '../../../../shared/components/shared-card/shared-card.component';
import { RouterLink } from '@angular/router';

@Component({
  imports: [SharedBgComponent, SharedCardComponent, RouterLink],
  selector: 'app-categories-details',
  styleUrl: './categories-details.component.css',
  templateUrl: './categories-details.component.html',
})
export class CategoriesDetailsComponent implements OnInit {
  private readonly categoryService = inject(CategoryService);
  private readonly productService = inject(ProductService);

  id = input('');
  productaaByCategory = signal<Product[]>([]);

  ngOnInit(): void {
    this.getProductsByCategory();
  }
  getProductsByCategory(): void {
    this.productService.getProductsByCategory(this.id()).subscribe({
      next: (res) => {
        this.productaaByCategory.set(res.data);
      },
    });
  }
}
