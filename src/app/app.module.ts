import { BrowserModule } from '@angular/platform-browser';
import { LOCALE_ID, CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { NgProgressModule } from 'ngx-progressbar';
import { NgProgressHttpModule } from 'ngx-progressbar/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { PreloaderComponent } from './preloader/preloader.component';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { OverlayContainer } from '@angular/cdk/overlay';
import { CustomOverlayContainer } from './utils/custom-overlay-container';
import localeFr from '@angular/common/locales/fr'
import { registerLocaleData } from '@angular/common';

import { AppInterceptor } from './utils/app-interceptor';
import { AddJwtInterceptor } from './interceptors/add-jwt.interceptor';

import { MatSnackBarModule } from '@angular/material/snack-bar';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

@NgModule({
  declarations: [
    AppComponent,
    PreloaderComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    NgbModule,
    SlickCarouselModule,
    NgProgressModule,
    NgProgressHttpModule,
    MatSnackBarModule,
    InfiniteScrollModule
  ],
  providers: [
    { provide: OverlayContainer, useClass: CustomOverlayContainer },
    { provide: HTTP_INTERCEPTORS, useClass: AppInterceptor, multi: true },
    // { provide: HTTP_INTERCEPTORS, useClass: AddJwtInterceptor, multi: true },
    { provide: LOCALE_ID, useValue: "fr-FR" }
  ],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AppModule {
  constructor() {
    registerLocaleData(localeFr, 'fr-FR')
  }
}
