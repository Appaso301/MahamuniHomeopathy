import { Component } from '@angular/core';

interface ExploreLink {
  label: string;
  description: string;
  path: string;
  number: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent {
  readonly exploreLinks: ExploreLink[] = [
    {
      label: 'About the hospital',
      description: 'Find verified information about the hospital and its location.',
      path: '/about',
      number: '01'
    },
    {
      label: 'Meet the doctors',
      description: 'Practitioner details will be shared after verification.',
      path: '/doctors',
      number: '02'
    },
    {
      label: 'Explore treatments',
      description: 'Patient-friendly treatment information, reviewed before publishing.',
      path: '/treatments',
      number: '03'
    },
    {
      label: 'Read health articles',
      description: 'General information to help prepare for a healthcare conversation.',
      path: '/articles',
      number: '04'
    }
  ];
}
