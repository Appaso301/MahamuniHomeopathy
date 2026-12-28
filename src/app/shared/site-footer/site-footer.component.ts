import { Component } from '@angular/core';

import { HOSPITAL_PROFILE } from '../../data/site-content.data';

@Component({
  selector: 'app-site-footer',
  templateUrl: './site-footer.component.html'
})
export class SiteFooterComponent {
  readonly profile = HOSPITAL_PROFILE;
  readonly year = new Date().getFullYear();
}
