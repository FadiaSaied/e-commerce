import { Component, inject, OnInit, signal } from '@angular/core';
import { TitleOfSectionsComponent } from '../../../../../../shared/ui/title-of-sections/title-of-sections.component';
import { ProductService } from '../../../../../../core/services/product.service';
import { Product } from '../../../../../../core/models/product.interface';

import { SharedCardComponent } from '../../../../../../shared/components/shared-card/shared-card.component';

@Component({
  imports: [TitleOfSectionsComponent, SharedCardComponent],
  selector: 'app-products-section',
  styleUrl: './products-section.component.css',
  templateUrl: './products-section.component.html',
})
export class ProductsSectionComponent implements OnInit {
  private readonly productService = inject(ProductService);

  allProducts = signal<Product[]>([]);

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(pageNumber: number = 1): void {
    this.productService.getAllProducts(pageNumber).subscribe({
      next: (res) => {
        this.allProducts.set(res.data);
      },
    });
  }
}
