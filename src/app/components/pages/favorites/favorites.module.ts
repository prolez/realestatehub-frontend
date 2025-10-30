import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SlickCarouselModule } from 'ngx-slick-carousel';

import { FavoritesRoutingModule } from './favorites-routing.module';
import { FavoritesComponent } from './favorites.component';

import { SharedModule } from '../../shared/shared.module';
import { ContentComponent } from './content/content.component'

@NgModule({
  declarations: [FavoritesComponent, ContentComponent],
  imports: [
    CommonModule,
    FavoritesRoutingModule,
    SharedModule,
    NgbModule,
    SlickCarouselModule
  ]
})
export class FavoritesModule { }
