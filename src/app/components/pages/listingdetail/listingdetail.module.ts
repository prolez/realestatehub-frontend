import { NgModule } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SlickCarouselModule } from 'ngx-slick-carousel';

import { ListingdetailRoutingModule } from './listingdetail-routing.module';
import { ListingdetailComponent } from './listingdetail.component';

import { SharedModule } from '../../shared/shared.module';
import { ContentComponent } from './content/content.component'
import { SimilarlistingComponent } from './similarlisting/similarlisting.component';
import { MapComponent } from './map/map.component';
import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [ListingdetailComponent, ContentComponent, SimilarlistingComponent, MapComponent],
  imports: [
    CommonModule,
    ListingdetailRoutingModule,
    SharedModule,
    NgbModule,
    SlickCarouselModule,
    FormsModule
  ],
  providers: [DecimalPipe]
})
export class ListingdetailModule { }
