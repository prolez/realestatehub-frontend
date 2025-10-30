import { Component, NgZone, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { GeoDTO } from 'src/app/services/dto/geo.dto';
import { Feature, Geometry } from 'src/app/services/dto/geojson.dto';
import { GeoService } from 'src/app/services/geo.service';
import * as L from 'leaflet';
import 'leaflet.markercluster';
import 'leaflet-extra-markers';
import { PropertiesService } from 'src/app/services/properties.service';
import { ProgramDTO } from 'src/app/services/dto/program.dto';
import { combineLatest } from 'rxjs';
import { SearchParams } from 'src/app/services/dto/search-params';
import { ApiEndpointsService } from 'src/app/services/api-endpoints.service';
import { ZipCodeDTO } from 'src/app/services/dto/location.dto';
import { Meta } from '@angular/platform-browser';
@Component({
  selector: 'app-content',
  templateUrl: './content.component.html',
  styleUrls: ['./content.component.css'],
})
export class ContentComponent implements OnInit {
  locations: GeoDTO[] = [];

  formAdvancedFilter: FormGroup;

  sort = 'null';

  map: L.Map;

  filter_total = 0;

  limit = 10;

  options = {
    layers: [
      L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: 'Open Street Map',
        detectRetina: true,
      }),
    ],
    zoom: 10,
    center: L.latLng(48.867424, 2.346267),
  };

  centre = L.latLng(48.867424, 2.346267);

  mapCenter: L.LatLng;

  layers = [];

  programs: ProgramDTO[];

  programsToDisplay: ProgramDTO[];

  scrollDistance = 2;

  scrollThrottle = 50;

  constructor(
    private activatedRoute: ActivatedRoute,
    private metaService: Meta,
    private geoService: GeoService,
    private propertiesService: PropertiesService,
    private router: Router,
    private zone: NgZone,
    private builder: FormBuilder,
    public endpointsService: ApiEndpointsService
  ) {}

  ngOnInit() {
    combineLatest(
      this.activatedRoute.params,
      this.activatedRoute.queryParams,
      (params, qparams) => ({ params, qparams })
    ).subscribe((allParams) => {
      this.formAdvancedFilter = this.builder.group({
        pieces: new FormControl(
          allParams.qparams.hasOwnProperty('pieces')
            ? allParams.qparams['pieces']
            : 'null'
        ),
        prix: new FormControl(
          allParams.qparams.hasOwnProperty('prix')
            ? allParams.qparams['prix']
            : ''
        ),
        livraison: new FormControl(
          allParams.qparams.hasOwnProperty('livraison')
            ? allParams.qparams['livraison']
            : 'null'
        ),
      });
      this.sort = allParams.qparams.hasOwnProperty('tri')
        ? allParams.qparams['tri']
        : 'null';
      this.doSearch(allParams.params['locations'], allParams.qparams);
    });
  }

  private refreshPrograms(data: GeoDTO[], filters) {
    this.programs = [];
    const sps: SearchParams = {
      insees: data.map(location => location.insee).filter(el => el),
      typology:
        filters && filters.hasOwnProperty('pieces') && filters['pieces']
          ? filters['pieces']
          : '',
      delivery:
        filters && filters.hasOwnProperty('livraison') && filters['livraison']
          ? filters['livraison']
          : '',
      price:
        filters && filters.hasOwnProperty('prix') && filters['prix']
          ? filters['prix']
          : '',
      sort: this.sort
    };
    this.propertiesService.getPrograms(sps).then((ret) => {
      this.programs = ret;
      if (this.locations.length === 1) {
        this.metaService.updateTag({ name: 'description', content: "Découvrez les " + this.programs.map(el => el.properties.length).reduce((partialSum, a) => partialSum + a, 0) + " logements neufs sur " + this.locations[0].nom + ", " + this.programs.length + " programmes en VEFA (Vente en l'État Futur d'Achèvement) commercialisés." });
      } else {
        this.metaService.updateTag({ name: 'description', content: "" });

      }
      this.programsToDisplay = this.programs.slice(0, 10);
      this.addProgramsToMap(this.programs);
    });
  }

  onModalScrollDown () {
    this.programsToDisplay.push(...this.programs.slice(this.programsToDisplay.length, this.programsToDisplay.length + 10));
  }

  applyFilter(values) {
    let fields = {};
    // filtre les valeurs vide
    Object.keys(values).forEach(
      (key) =>
        (fields[key] =
          values[key] !== 'null' && values[key] !== '' ? values[key] : null)
    );
    this.router.navigate([], {
      queryParams: fields,
      relativeTo: this.activatedRoute,
      queryParamsHandling: 'merge'
    });
    this.advanceBtn();
  }

  locationsChanged(locations: ZipCodeDTO[]): void {
    this.router.navigate([
      '/les-programmes/' +
      locations
        .filter((zipCode) => zipCode.slug)
        .map((location) => {
          return location.slug + '-' + location.code;
        })
        .join(',')
    ],
    {
      relativeTo: this.activatedRoute,
      queryParamsHandling: 'merge'
    });
  }

  onAddressChange(event) {
    console.log('onAddressChange', event);
  }

  onMapReady(map: L.Map) {
    this.map = map;
  }

  resetAdvancedFilters() {
    this.formAdvancedFilter = this.builder.group({
      pieces: new FormControl('null'),
      prix: new FormControl(''),
      livraison: new FormControl('null')
    });
  }

  doSearch(locationsParam: string, queryParams: any) {
    this.layers = [];
    this.locations = [];
    const params = locationsParam ? locationsParam.split(',') : [];
    Promise.all(
      params
        .filter((el) => el)
        .map((param) => {
          const dn = param.split(/-(?=[^-]+$)/);
          if (dn[1].length === 2) {
            return new Promise<GeoDTO>(async (resolve, reject) => {
              try {
                const feature = await this.geoService.getDepartementGeojson(
                  dn[1]
                );
                resolve({
                  code: feature.properties.code,
                  contour: feature.geometry as Geometry,
                  nom: feature.properties.nom,
                  slug: dn[0],
                  insee: dn[1]
                });
              } catch (error) {
                reject(error);
              }
            });
          } else if (dn[1].length === 5) {
            return new Promise<GeoDTO>(async (resolve, reject) => {
              try {
                const cd = await this.geoService.getCommuneInseeFromCodePostal(dn[1], dn[0]);
                const feature = await this.geoService.getCommuneGeojson(cd.insee);
                resolve({
                  code: dn[1],
                  contour: feature.geometry as Geometry,
                  nom: cd.city,
                  slug: dn[0],
                  insee: cd.insee
                });
              } catch (error) {
                reject(error);
              }
            });
          }
        })
    )
      .then((locations) => {
        // Filtre des locations sur les mauvais input
        locations = locations.filter((el) => el);

        // Cas où il n'y pas pas de filtre
        const l = [];
        if (locations.length === 0) {
          l.push({
            code: '',
            contour: null,
            codeRegion: 11,
            nom: 'Île-de-France',
          });
        }

        // supprime les codes postaux inclus dans les dept
        const sortedzipCodes = locations
          .map((location) => location.code)
          .sort()
          .filter((s) => s.length === 2);
        locations.forEach((location) => {
          if (
            ((location.code.length > 2 &&
              !sortedzipCodes.includes(location.code.substring(0, 2))) ||
              location.code.length === 2) &&
            location.contour
          ) {
            l.push(location);
          }
        });

        // affectation à la variable propagée
        this.locations = l;

        // Ajout du contourage
        this.addContoursToMap(this.locations);

        // Centrage de la map
        if (locations.length !== 0) {
          this.map.fitBounds(L.featureGroup(this.layers).getBounds());
        }

        // Récupération des programmes
        this.refreshPrograms(l, queryParams);
      })
      .catch((error) => {
        console.log(error);
        console.error(
          'La récupération des informations des communes ont échoués.'
        );
      });
  }

  private addProgramsToMap(programs: ProgramDTO[]) {
    // https://github.com/Leaflet/Leaflet.markercluster#usage
    // https://www.datavis.fr/index.php?page=leaflet-cluster
    const mcg = L.markerClusterGroup({
      showCoverageOnHover: false,
    });
    programs.forEach((program) => {
      if (program.coordinates)
          this.addMarkerToLayer(
            mcg,
            program
          );
    });
    this.layers.push(mcg);
  }

  private addMarkerToLayer(
    layer: L.Map | L.LayerGroup<any>,
    program: ProgramDTO
  ) {
    const myIcon = L.divIcon({
      html: Math.round((program.pricefrom / 1000)) + 'K &euro;',
      className: 'location-div-icon',
    });
    const marker = L.marker(L.latLng(
      program.coordinates.coordinates[1],
      program.coordinates.coordinates[0]
    ), {
      icon: myIcon,
    }).addTo(layer);
    marker.on('click', (e) => {
      this.zone.run(() =>
        this.router.navigate(['/les-programmes/' + program.location.city_slug + '-' + program.location.zipcode + '/' + program.title_slug + '/' + program.id])
      );
    });
    marker.on('mouseover', (e) => {
      const mark: L.Marker = e.target;
      const tooltip = mark.getTooltip();
      if (!tooltip) {
        const content =
          '<div class="mapboxgl-popup"><div class="mapboxgl-popup-content"><img src="' +
          this.endpointsService.createUrlImageThumbnail(
            program.images[0].directus_files_id, 520, 350) +
          '" alt="' +
          program.title +
          '"/> ' +
          '<div class="acr-listing-popup-body">'

          + '<h5><a ng-reflect-router-link="/les-programmes/' + program.location.city_slug + '-' + program.location.zipcode + '/' + program.title_slug + '/' + program.id + `" href="/les-programmes/`  + program.location.city_slug + '-' + program.location.zipcode + '/' + program.title_slug + '/' + program.id + '" title="' + program.title + '">' + program.title + '</a></h5>'

          // + '<span class="listing-price">' +
          // this.decimalPipe.transform(program.pricefrom, '1.0-0') + ' €'
          // + '</span>'

          + '<p style="margin: unset"><i class="fas fa-map-marker-alt text-muted"></i> ' + program.location.city + ' (' + program.location.zipcode + ')</p>';

          + '</div></div> </div>';

        mark.bindPopup(content);
        mark.openPopup();
      }
    });
  }

  private addGeojsonLayer(geojsonFeature: Feature) {
    this.layers.push(L.geoJSON(geojsonFeature as any));
  }

  private addContoursToMap(locations: GeoDTO[]) {
    locations.forEach((location) => {
      if (location.contour) {
        this.addGeojsonLayer({
          type: 'Feature',
          geometry: location.contour,
          properties: {
            code: location.code,
            nom: location.nom,
          },
        });
      }
    });
  }

  onCenterChange(center: L.LatLng) {
    setTimeout(() => {
      this.mapCenter = center;
    });
  }

  onSortValueChanged(e) {
    this.router.navigate([], {
      queryParams: { tri: e != 'null' ? e : null },
      relativeTo: this.activatedRoute,
      queryParamsHandling: 'merge',
    });
  }

  onZoomChange(zoom: number) {

  }

  advanceMethod: boolean = true;
  advanceBtn() {
    this.advanceMethod = !this.advanceMethod;
  }
  select2Options = {
    multiple: true,
  };
  'deliverylist' = [
    { id: 'null', text: 'Indifférent' },
    { id: '0', text: 'Immédiate' },
    { id: '2022', text: '2022' },
    { id: '2023', text: '2023' },
    { id: '2024', text: '2024' },
    { id: '2025', text: '2025' },
  ];
  'typelist' = [
    { id: 'null', text: '1 pièce et +' },
    { id: '2', text: '2 pièce et +' },
    { id: '3', text: '3 pièce et +' },
    { id: '4', text: '4 pièce et +' },
    { id: '5', text: '5 pièce et +' },
  ];
  'sortbylist' = [
    { id: 'null', text: 'Les plus pertinents' },
    { id: 'price-asc', text: 'Prix croissant' },
    { id: 'price-desc', text: 'Prix décroissant' },
    { id: 'delivery-asc', text: 'Date de livraison croissant' },
    { id: 'delivery-desc', text: 'Date de livraison décroissant' },
    { id: 'publication-desc', text: 'Nouveautés' },
  ];
}
