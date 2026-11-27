import { Component, inject, input, OnInit, signal } from '@angular/core';
import { BrandService } from '../../../../core/services/brand.service';
import { Brand } from '../../../../core/models/brand.interface';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-brand-details',
  styleUrl: './brand-details.component.css',
  templateUrl: './brand-details.component.html',
})
export class BrandDetailsComponent implements OnInit {
  private readonly brandService = inject(BrandService);

  id = input('');
  brand = signal<Brand>({} as Brand);
  ngOnInit(): void {
    this.getBrand();
  }
  getBrand(): void {
    this.brandService.getSpecificBrand(this.id()).subscribe({
      next: (res) => {
        this.brand.set(res.data);
      },
    });
  }
}
