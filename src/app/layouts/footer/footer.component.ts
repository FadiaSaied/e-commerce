import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SiteInfoComponent } from '../../shared/ui/pages/site-info/site-info.component';

@Component({
  imports: [RouterLink, SiteInfoComponent],
  selector: 'app-footer',
  styleUrl: './footer.component.css',
  templateUrl: './footer.component.html',
})
export class FooterComponent {}
