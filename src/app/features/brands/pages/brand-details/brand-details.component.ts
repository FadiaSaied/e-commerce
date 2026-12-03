import { Component, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../../../core/services/product.service';

import { SharedBgComponent } from '../../../../shared/ui/shared-bg/shared-bg.component';
import { SharedCardComponent } from '../../../../shared/components/shared-card/shared-card.component';
import { Product } from '../../../../core/models/product.interface';

@Component({
  imports: [RouterLink, SharedBgComponent, SharedCardComponent],
  selector: 'app-brand-details',
  styleUrl: './brand-details.component.css',
  templateUrl: './brand-details.component.html',
})
export class BrandDetailsComponent implements OnInit {
  private readonly productService = inject(ProductService);

  id = input('');
  brand = signal<Product[]>([]);
  ngOnInit(): void {
    this.getBrand();
  }
  getBrand(): void {
    this.productService.getProductsByBrand(this.id()).subscribe({
      next: (res) => {
        console.log(res.data);
        this.brand.set(res.data);
      },
    });
  }
}
