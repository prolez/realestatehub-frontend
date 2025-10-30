import { NgModule } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelect2Module } from 'ng-select2';

import { ListingmapRoutingModule } from './listingmap-routing.module';
import { ListingmapComponent } from './listingmap.component';

import { SharedModule } from '../../shared/shared.module';
import { ContentComponent } from './content/content.component';
import { FormsModule } from '@angular/forms';
import { InfiniteScrollModule } from 'ngx-infinite-scroll';

@NgModule({
  declarations: [ListingmapComponent, ContentComponent],
  imports: [
    CommonModule,
    FormsModule,
    ListingmapRoutingModule,
    SharedModule,
    NgbModule,
    NgSelect2Module,
    InfiniteScrollModule
  ],
  providers: [DecimalPipe]
})
export class ListingmapModule {}
