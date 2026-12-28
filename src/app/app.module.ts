import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AppointmentComponent } from './features/appointments/appointment.component';
import { ContentPageComponent } from './features/content-page/content-page.component';
import { HomeComponent } from './features/home/home.component';
import { NotFoundComponent } from './features/not-found/not-found.component';
import { SiteFooterComponent } from './shared/site-footer/site-footer.component';
import { SiteHeaderComponent } from './shared/site-header/site-header.component';

@NgModule({
  declarations: [
    AppComponent,
    AppointmentComponent,
    ContentPageComponent,
    HomeComponent,
    NotFoundComponent,
    SiteFooterComponent,
    SiteHeaderComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    AppRoutingModule,
    RouterModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
