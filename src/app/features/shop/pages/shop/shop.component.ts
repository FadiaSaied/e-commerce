import { Component, inject, signal } from '@angular/core';
import { Product } from '../../../../core/models/product.interface';
import { ProductService } from '../../../../core/services/product.service';
import { SharedCardComponent } from '../../../../shared/components/shared-card/shared-card.component';
import { SharedBgComponent } from '../../../../shared/ui/shared-bg/shared-bg.component';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  imports: [SharedCardComponent, SharedBgComponent, NgxPaginationModule],
  selector: 'app-shop',
  styleUrl: './shop.component.css',
  templateUrl: './shop.component.html',
})
export class ShopComponent {
  private readonly productService = inject(ProductService);

  allProducts = signal<Product[]>([]);
  pageSize = signal(0);
  p = signal(0);
  total = signal(0);

  ngOnInit(): void {
    this.getAllProducts();
  }

  getAllProducts(pageNumber: number = 1): void {
    this.productService.getAllProducts(pageNumber).subscribe({
      next: (res) => {
        this.allProducts.set(res.data);
        console.log(res);
        this.pageSize.set(res.metadata.limit);
        this.p.set(res.metadata.currentPage);
        this.total.set(res.results);
      },
    });
  }

  pageChanged(e: number) {
    this.getAllProducts(e);
  }
}
