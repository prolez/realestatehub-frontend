import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { NgSelect2Module } from 'ng-select2';

import { AppComponent } from './app/app.component';
import { BlockctaComponent } from './blockcta/blockcta.component';
import { BlogsidebarComponent } from './blogsidebar/blogsidebar.component';
import { BluectaComponent } from './bluecta/bluecta.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { CalculatorComponent } from './calculator/calculator.component';
import { FooterComponent } from './footer/footer.component';
import { FootertwoComponent } from './footertwo/footertwo.component';
import { FormboxComponent } from './formbox/formbox.component';
import { HeaderComponent } from './header/header.component';
import { HeadertwoComponent } from './headertwo/headertwo.component';
import { HeaderthreeComponent } from './headerthree/headerthree.component';
import { HeaderfourComponent } from './headerfour/headerfour.component';
import { HeaderfiveComponent } from './headerfive/headerfive.component';
import { ListingsidebarComponent } from './listingsidebar/listingsidebar.component';
import { MenuComponent } from './menu/menu.component';
import { MobilemenuComponent } from './mobilemenu/mobilemenu.component';
import { UserbreadcrumbComponent } from './userbreadcrumb/userbreadcrumb.component';
import { RelatedpostComponent } from './relatedpost/relatedpost.component';
import { LocationinputComponent } from './locationinput/locationinput.component';

import { MatAutocompleteModule } from '@angular/material/autocomplete';
import { MatChipsModule } from '@angular/material/chips';
import { MatInputModule } from '@angular/material/input';
import { MatSliderModule } from '@angular/material/slider';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListingComponent } from './listing/listing.component';
import { MortgageCalculatorComponent } from './mortgage-calculator/mortgage-calculator.component';
import { FavoritesbtnComponent } from './favoritesbtn/favoritesbtn.component';
import { ContactformComponent } from './contactform/contactform.component';
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
import { CallbackPipe } from './pipes/callback.pipe';
import { ClickStopPropagationDirective } from './directives/click-stop-propagation.directive';

@NgModule({
  declarations: [
    AppComponent,
    BlockctaComponent,
    BlogsidebarComponent,
    BluectaComponent,
    BreadcrumbComponent,
    CalculatorComponent,
    FooterComponent,
    FootertwoComponent,
    FormboxComponent,
    HeaderComponent,
    HeadertwoComponent,
    HeaderthreeComponent,
    HeaderfourComponent,
    HeaderfiveComponent,
    ListingsidebarComponent,
    MenuComponent,
    MobilemenuComponent,
    UserbreadcrumbComponent,
    RelatedpostComponent,
    LocationinputComponent,
    ListingComponent,
    MortgageCalculatorComponent,
    FavoritesbtnComponent,
    ContactformComponent,
    CallbackPipe,
    ClickStopPropagationDirective
  ],
  imports: [
    CommonModule,
    RouterModule,
    SlickCarouselModule,
    NgbModule,
    NgSelect2Module,
    FormsModule,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatChipsModule,
    MatInputModule,
    MatSliderModule,
    LeafletModule
  ],
  exports: [
    AppComponent,
    BlockctaComponent,
    BlogsidebarComponent,
    BluectaComponent,
    BreadcrumbComponent,
    CalculatorComponent,
    FooterComponent,
    FootertwoComponent,
    FormboxComponent,
    HeaderComponent,
    HeadertwoComponent,
    HeaderthreeComponent,
    HeaderfourComponent,
    HeaderfiveComponent,
    ListingsidebarComponent,
    UserbreadcrumbComponent,
    RelatedpostComponent,
    LocationinputComponent,
    ListingComponent,
    MortgageCalculatorComponent,
    FavoritesbtnComponent,
    ContactformComponent,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatChipsModule,
    MatInputModule,
    MatSliderModule,
    LeafletModule,
    CallbackPipe,
    ClickStopPropagationDirective
  ],
})
export class SharedModule {}
