import { Component, Input, OnInit } from '@angular/core';
import { ProgramDTO } from 'src/app/services/dto/program.dto';
import { PropertiesService } from 'src/app/services/properties.service';
import { GeoService } from 'src/app/services/geo.service';

@Component({
  selector: 'app-similarlisting',
  templateUrl: './similarlisting.component.html',
  styleUrls: ['./similarlisting.component.css'],
})
export class SimilarlistingComponent {
  public programs: ProgramDTO[];

  @Input('listing') set listing(program: ProgramDTO) {
    if (program) {
      this.geoService.getVillesVoisines(program.location.zipcode).then((data) => {
        // TODO DES FOIS RETOURNE UN OBJECT ET DES FOIS UN ARRAY...
        const list = [...new Set(data.map((vv) => vv.code_postal))];
        this.propertiesService
          .getPrograms({
            zipcodes_in: list.join(','),
            ninIds: program.id
          })
          .then((data) => {
            this.programs = data;
          });
      });
    }
  }

  constructor(
    private propertiesService: PropertiesService,
    private geoService: GeoService
  ) {}

  // Settings
  settings = {
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: '.slider-prev',
    nextArrow: '.slider-next',
    dots: false,
    responsive: [
      {
        breakpoint: 991,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };
}
