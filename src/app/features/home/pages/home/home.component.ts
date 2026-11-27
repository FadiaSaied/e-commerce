import { Component, inject, signal } from '@angular/core';
import { SliderComponent } from './components/slider/slider.component';

import { ProductsSectionComponent } from './components/products-section/products-section.component';
import { SiteInfoComponent } from '../../../../shared/ui/pages/site-info/site-info.component';
import { TitleOfSectionsComponent } from '../../../../shared/ui/title-of-sections/title-of-sections.component';
import { CategoryService } from '../../../../core/services/category.service';
import { Category } from '../../../cart/models/cart.interface';
import { SharedCategoryComponent } from '../../../../shared/components/shared-category/shared-category.component';
import { RouterLink } from '@angular/router';

@Component({
  imports: [
    SliderComponent,
    ProductsSectionComponent,
    SiteInfoComponent,
    TitleOfSectionsComponent,
    SharedCategoryComponent,
    RouterLink,
  ],
  selector: 'app-home',
  styleUrl: './home.component.css',
  templateUrl: './home.component.html',
})
export class HomeComponent {
  private readonly categoryService = inject(CategoryService);

  allCategories = signal<Category[]>([]);

  ngOnInit(): void {
    this.getAllCategories();
  }

  getAllCategories(): void {
    this.categoryService.getAllCategories().subscribe({
      next: (res) => {
        this.allCategories.set(res.data);
      },
    });
  }
}
