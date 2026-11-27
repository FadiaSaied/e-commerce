import { Component, inject, OnInit, signal } from '@angular/core';
import { BrandService } from '../../../../core/services/brand.service';
import { Brand } from '../../../../core/models/brand.interface';
import { RouterLink } from '@angular/router';
import { SharedBgComponent } from '../../../../shared/ui/shared-bg/shared-bg.component';

@Component({
  imports: [RouterLink, SharedBgComponent],
  selector: 'app-brands',
  styleUrl: './brands.component.css',
  templateUrl: './brands.component.html',
})
export class BrandsComponent implements OnInit {
  private readonly brandService = inject(BrandService);

  allBrands = signal<Brand[]>([]);

  ngOnInit(): void {
    this.getAllBrands();
  }

  getAllBrands(): void {
    this.brandService.getAllBrands().subscribe({
      next: (res) => {
        this.allBrands.set(res.data);
      },
    });
  }
}
