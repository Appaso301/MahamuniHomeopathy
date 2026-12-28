import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AppointmentComponent } from './features/appointments/appointment.component';
import { ContentPageComponent } from './features/content-page/content-page.component';
import { HomeComponent } from './features/home/home.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Mahamuni Homeopathy Hospital',
    data: {
      seo: {
        description: 'Patient information and hospital updates from Mahamuni Homeopathy Hospital in Maharashtra, India.'
      }
    }
  },
  {
    path: 'about',
    component: ContentPageComponent,
    data: {
      pageKey: 'about',
      seo: { description: 'Learn about Mahamuni Homeopathy Hospital. Verified hospital history, facilities and address details will be added when available.' }
    },
    title: 'About Us | Mahamuni Homeopathy Hospital'
  },
  {
    path: 'doctors',
    component: ContentPageComponent,
    data: {
      pageKey: 'doctors',
      seo: { description: 'Practitioner profiles for Mahamuni Homeopathy Hospital will be published after qualifications and profile details are verified.' }
    },
    title: 'Doctors | Mahamuni Homeopathy Hospital'
  },
  {
    path: 'treatments',
    component: ContentPageComponent,
    data: {
      pageKey: 'treatments',
      seo: { description: 'General guidance for discussing care options, medicines and follow-up with a qualified healthcare professional.' }
    },
    title: 'Treatments | Mahamuni Homeopathy Hospital'
  },
  {
    path: 'conditions',
    component: ContentPageComponent,
    data: {
      pageKey: 'conditions',
      seo: { description: 'General information about seeking appropriate care. Website content cannot diagnose symptoms or replace individual medical advice.' }
    },
    title: 'Conditions | Mahamuni Homeopathy Hospital'
  },
  {
    path: 'gallery',
    component: ContentPageComponent,
    data: {
      pageKey: 'gallery',
      seo: { description: 'Hospital-approved images from Mahamuni Homeopathy Hospital will be added when available.' }
    },
    title: 'Gallery | Mahamuni Homeopathy Hospital'
  },
  {
    path: 'articles',
    component: ContentPageComponent,
    data: {
      pageKey: 'articles',
      seo: { description: 'Patient information drafts from Mahamuni Homeopathy Hospital. Articles are pending clinical review and are not individual medical advice.' }
    },
    title: 'Health Articles | Mahamuni Homeopathy Hospital'
  },
  {
    path: 'articles/:slug',
    component: ContentPageComponent,
    data: {
      pageKey: 'articleDetail',
      seo: { description: 'Patient information from Mahamuni Homeopathy Hospital. This article is pending clinical review and is not individual medical advice.' }
    },
    title: 'Health Article | Mahamuni Homeopathy Hospital'
  },
  {
    path: 'appointments',
    component: AppointmentComponent,
    title: 'Appointment Request | Mahamuni Homeopathy Hospital',
    data: {
      seo: { description: 'Preview the appointment request form for Mahamuni Homeopathy Hospital. This form does not submit or store personal information.' }
    }
  },
  {
    path: 'contact',
    component: ContentPageComponent,
    data: {
      pageKey: 'contact',
      seo: { description: 'Contact information and directions for Mahamuni Homeopathy Hospital will be published after details are verified.' }
    },
    title: 'Contact | Mahamuni Homeopathy Hospital'
  },
  {
    path: 'not-found',
    component: NotFoundComponent,
    title: 'Page Not Found | Mahamuni Homeopathy Hospital',
    data: {
      seo: {
        description: 'The requested page could not be found.',
        noindex: true
      }
    }
  },
  { path: '**', redirectTo: 'not-found' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
