import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TitleOfSectionsComponent } from '../../../../shared/ui/title-of-sections/title-of-sections.component';
import { CategoryService } from '../../../../core/services/category.service';
import { Category } from '../../../../core/models/product.interface';
import { SharedCategoryComponent } from '../../../../shared/components/shared-category/shared-category.component';
import { SharedBgComponent } from '../../../../shared/ui/shared-bg/shared-bg.component';

@Component({
  imports: [SharedCategoryComponent, SharedBgComponent],
  selector: 'app-categories',
  styleUrl: './categories.component.css',
  templateUrl: './categories.component.html',
})
export class CategoriesComponent implements OnInit {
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
