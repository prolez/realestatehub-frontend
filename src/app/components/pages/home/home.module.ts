import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { NgSelect2Module } from 'ng-select2';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';

import { SharedModule } from '../../shared/shared.module';
import { BannerComponent } from './banner/banner.component';
import { FormsModule } from '@angular/forms';
import { LocationComponent } from './location/location.component';
import { LatestblogComponent } from './latestblog/latestblog.component';
import { ClientsComponent } from './clients/clients.component';
import { BlueContactComponent } from './contact/bluecontact.component';
import { RecentlistingComponent } from './recentlisting/recentlisting.component';
import { AboutComponent } from './about/about.component';

@NgModule({
  declarations: [
    HomeComponent,
    BannerComponent,
    LocationComponent,
    LatestblogComponent,
    ClientsComponent,
    BlueContactComponent,
    RecentlistingComponent,
    AboutComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    HomeRoutingModule,
    SharedModule,
    SlickCarouselModule,
    NgbModule,
    NgSelect2Module,
  ],
})
export class HomeModule {}
