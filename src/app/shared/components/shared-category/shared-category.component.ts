import { Component, input } from '@angular/core';
import { Category } from '../../../core/models/product.interface';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-shared-category',
  styleUrl: './shared-category.component.css',
  templateUrl: './shared-category.component.html',
})
export class SharedCategoryComponent {
  category = input.required<Category>();
}
