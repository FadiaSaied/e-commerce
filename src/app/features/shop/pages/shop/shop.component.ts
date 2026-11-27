import { Component, inject, input, signal } from '@angular/core';
import { Product } from '../../../../core/models/product.interface';
import { ProductService } from '../../../../core/services/product.service';
import { SharedCardComponent } from '../../../../shared/components/shared-card/shared-card.component';
import { SharedBgComponent } from '../../../../shared/ui/shared-bg/shared-bg.component';

@Component({
  imports: [SharedCardComponent, SharedBgComponent],
  selector: 'app-shop',
  styleUrl: './shop.component.css',
  templateUrl: './shop.component.html',
})
export class ShopComponent {
  private readonly productService = inject(ProductService);

  allProducts = signal<Product[]>([]);

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (res) => {
        this.allProducts.set(res.data);
      },
    });
  }
}
