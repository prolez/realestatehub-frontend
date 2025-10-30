import { Component, ViewChild, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import agents from '../../../../data/agents.json';
import { ProgramDTO } from 'src/app/services/dto/program.dto';
import { PropertiesService } from 'src/app/services/properties.service';
import { PropertyDTO } from 'src/app/services/dto/property.dto';
import { AppService } from 'src/app/app.service';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ApiEndpointsService } from 'src/app/services/api-endpoints.service';
import { DecimalPipe } from '@angular/common';
import { GeoService } from 'src/app/services/geo.service';
import { MapComponent } from '../map/map.component';

@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css'],
})
export class ContentComponent implements OnInit {
  constructor(
    private router: Router,
    private titleService: Title,
    private metaService: Meta,
    private activatedRoute: ActivatedRoute,
    private programService: PropertiesService,
    private modalService: NgbModal,
    public appService: AppService,
    public endpointsService: ApiEndpointsService,
    private decimalPipe: DecimalPipe,
    private geoService: GeoService
  ) {}

  public item: ProgramDTO;
  public propertiesGroup: any;
  @ViewChild(MapComponent)
  mapComponent: MapComponent;

  public columnToMask = [];

  public department_slug: string;

  public agents = agents;
  public getAuthor(items: string | any[]) {
    var elems = agents.filter((item: { id: string }) => {
      return items.includes(item.id);
    });
    return elems;
  }

  public listingdetails: ProgramDTO;

  ngOnInit(): void {
    this.activatedRoute.params.subscribe(params => {
      // routeCalculator est initialisé lors du
      // changement de route sur les programmes à proxymité
      if (this.mapComponent) {
        // reset children
        this.mapComponent.reset();
        // go top
        window.scroll(0,0);
      }

      this.getProgramById(params.locslug, params.programslug, params.id);
    });
  }

  public addToFavorites() {
    this.appService.addProgramToFavorites(this.item.id);
  }

  public getProgramById(locslug, programslug, id) {
    this.programService
      .getProgram(id)
      .then((data) => {
        this.item = data;
        if (this.item.title_slug !== programslug || (this.item.location.city_slug + '-' + this.item.location.zipcode) !== locslug) {
          this.router.navigate(['/notfound']);
        }

        // Modification du document title
        this.titleService.setTitle(this.item.title + ' - ' + this.item.location.city + ' (' + this.item.location.zipcode + ')' + ' - Programme immobilier neuf' + ' | votre_compagnie');
        this.metaService.updateTag({ name: 'description', content: 'Découvrez notre programme neuf ' + this.item.title + ' sur ' + this.item.location.city + ' (' + this.item.location.zipcode + '). ' + this.item.properties?.length + ' lots sont encore disponibles à partir de ' + this.decimalPipe.transform(this.item.pricefrom, '1.0-0') + '€. Contactez votre_compagnie.' });

        this.department_slug = this.item.location.department.name_slug + '-' + this.item.location.department.code;

        // Préparation de l'affichage les lots
        if (this.item.properties) {
          this.propertiesGroup = this.item.properties.filter(pf => pf.property_status !== "3").reduce(
            (result, item) => ({
              ...result,
              [item['typology']]: [...(result[item['typology']] || []), item]
            }),
            {}
          );
          if (this.item.properties.every(p => !p.title)) {
            this.columnToMask.push('title');
          }
          if (this.item.properties.every(p => !p.floor)) {
            this.columnToMask.push('floor');
          }
          if (this.item.properties.every(p => !p.price)) {
            this.columnToMask.push('price');
          }
        }
        // this.geoService.getOSMFromOverpass({
        //   name: 'Commerces',
        //   value: [4, 5, 19, 27, 29, 30, 49, 50]
        // }, this.item.coordinates.coordinates[1], this.item.coordinates.coordinates[0]);
      })
      .catch((error) => {
        console.error(
          `Le programme dont l'id vaut ${id} n'a pas pu être récupéré. Redirection.`
        );
        this.router.navigate(['/notfound']);
      });
  }

  public getTaxations(program: ProgramDTO) {
    return program.taxations?.map(p => p.taxations_id.name).join(', ');
  }

  public getAvailabilityColor(property: PropertyDTO) {
    switch(property.property_status) {
      case "1": {
        return '#30ca71';
      }
      case "2": {
        return '#ffa80a';
      }
    }
  }

  public extractMaxSquare(properties: PropertyDTO[]) {
    return properties.reduce((prev, current) => {
      return (prev.living_area > current.living_area) ? prev : current
    }).living_area;
  }

  // settings
  settings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    fade: true,
    asNavFor: '.listing-thumbnail-slider-nav',
  };
  settingsThumb = {
    slidesToShow: 4,
    slidesToScroll: 1,
    asNavFor: '.listing-thumbnail-slider-main',
    dots: false,
    centerMode: false,
    focusOnSelect: true,
    autoplay: true,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  openContactModal(content) {
    this.modalService.open(content, { centered: true });
  }
}
