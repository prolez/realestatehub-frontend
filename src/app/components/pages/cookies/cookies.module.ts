import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CookiesRoutingModule } from './cookies-routing.module';
import { CookiesComponent } from './cookies.component';

import { SharedModule } from '../../shared/shared.module';
import { ContentComponent } from './content/content.component'

@NgModule({
  declarations: [CookiesComponent, ContentComponent],
  imports: [
    CommonModule,
    CookiesRoutingModule,
    SharedModule
  ]
})
export class CookiesModule { }
