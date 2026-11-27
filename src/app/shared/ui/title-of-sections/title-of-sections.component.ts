import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-title-of-sections',
  styleUrl: './title-of-sections.component.css',
  templateUrl: './title-of-sections.component.html',
})
export class TitleOfSectionsComponent {
  title = input.required();
  highlight = input.required();
}
