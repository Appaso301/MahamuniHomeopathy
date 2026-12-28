import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AppointmentComponent } from './features/appointments/appointment.component';
import { ContentPageComponent } from './features/content-page/content-page.component';
import { HomeComponent } from './features/home/home.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Mahamuni Homeopathy Hospital' },
  { path: 'about', component: ContentPageComponent, data: { pageKey: 'about' }, title: 'About Us | Mahamuni Homeopathy Hospital' },
  { path: 'doctors', component: ContentPageComponent, data: { pageKey: 'doctors' }, title: 'Doctors | Mahamuni Homeopathy Hospital' },
  { path: 'treatments', component: ContentPageComponent, data: { pageKey: 'treatments' }, title: 'Treatments | Mahamuni Homeopathy Hospital' },
  { path: 'conditions', component: ContentPageComponent, data: { pageKey: 'conditions' }, title: 'Conditions | Mahamuni Homeopathy Hospital' },
  { path: 'gallery', component: ContentPageComponent, data: { pageKey: 'gallery' }, title: 'Gallery | Mahamuni Homeopathy Hospital' },
  { path: 'articles', component: ContentPageComponent, data: { pageKey: 'articles' }, title: 'Health Articles | Mahamuni Homeopathy Hospital' },
  { path: 'articles/:slug', component: ContentPageComponent, data: { pageKey: 'articleDetail' }, title: 'Health Article | Mahamuni Homeopathy Hospital' },
  { path: 'appointments', component: AppointmentComponent, title: 'Appointment Request | Mahamuni Homeopathy Hospital' },
  { path: 'contact', component: ContentPageComponent, data: { pageKey: 'contact' }, title: 'Contact | Mahamuni Homeopathy Hospital' },
  { path: 'not-found', component: NotFoundComponent, title: 'Page Not Found | Mahamuni Homeopathy Hospital' },
  { path: '**', redirectTo: 'not-found' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule {}
