import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-shared-bg',
  styleUrl: './shared-bg.component.css',
  templateUrl: './shared-bg.component.html',
})
export class SharedBgComponent {
  title = input.required();
  subTitle = input.required();
  paraghraph = input();
  paraghraphCategory = input();
}
