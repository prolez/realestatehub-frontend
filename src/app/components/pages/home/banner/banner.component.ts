import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ZipCodeDTO } from 'src/app/services/dto/location.dto';

@Component({
  selector: 'app-banner',
  templateUrl: './banner.component.html',
  styleUrls: ['./banner.component.css']
})
export class BannerComponent implements OnInit {
  locations: ZipCodeDTO[] = [];

  constructor(private router: Router) { }
  // Settings
  settings = {
    slidesToShow: 2,
    slidesToScroll: 2,
    arrows: false,
    dots: true,
    dotsClass: "slick-dots d-flex",
    autoplay: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  }

  ngOnInit(): void {
  }

  public search() {
    this.router.navigate([
      '/les-programmes/' +
        this.locations
        .filter((zipCode) => zipCode.slug)
        .map((location) => location.slug + '-' + location.code)
        .join(',')
    ]);
  }

  locationsChanged(locations: ZipCodeDTO[]): void {
    this.locations = locations;
  }

}
