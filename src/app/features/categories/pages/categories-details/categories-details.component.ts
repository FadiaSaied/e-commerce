import { Component, inject, input, OnInit, signal } from '@angular/core';
import { CategoryService } from '../../../../core/services/category.service';

import { DeCategory } from '../../../../core/models/de-category.interface';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SharedBgComponent } from '../../../../shared/ui/shared-bg/shared-bg.component';

@Component({
  imports: [DatePipe, SharedBgComponent],
  selector: 'app-categories-details',
  styleUrl: './categories-details.component.css',
  templateUrl: './categories-details.component.html',
})
export class CategoriesDetailsComponent implements OnInit {
  private readonly categoryService = inject(CategoryService);

  id = input('');
  category = signal<DeCategory>({} as DeCategory);

  ngOnInit(): void {
    this.getCategory();
  }
  getCategory(): void {
    this.categoryService.getSpecificCategory(this.id()).subscribe({
      next: (res) => {
        this.category.set(res.data);
      },
    });
  }
}
