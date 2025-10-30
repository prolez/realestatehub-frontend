import { Component, ElementRef, Input, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  MatAutocomplete,
  MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import { debounceTime, switchMap, tap } from 'rxjs/operators';
import {
  Feature,
  FeatureCollection,
  SimpleGeometry,
} from 'src/app/services/dto/geojson.dto';
import { GeoService } from 'src/app/services/geo.service';
import * as L from 'leaflet';
import { Route } from 'src/app/services/dto/mappy.dto';
import { OverpassDTO } from 'src/app/services/dto/overpass.dto';

@Component({
  selector: 'app-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.css'],
})
export class MapComponent implements OnInit {

  dataTypes: OverpassDTO[] = [
    {
      key: 'shopping',
      name: 'Commerces',
      icon: 'shop',
      marker_color: 'orange-dark',
      value: [4, 5, 19, 27, 29, 30, 49, 50],
      isChecked: false
    },
    {
      key: 'neighborhoodLife',
      name: 'Sorties',
      icon: 'bar',
      marker_color: 'green-light',
      value: [2, 3, 12, 13, 26, 31],
      isChecked: false
    },
    {
      key: 'education',
      name: 'Écoles',
      icon: 'school',
      marker_color: 'yellow',
      value: [6, 7, 8, 9, 10],
      isChecked: false
    },
    {
      key: 'transport',
    	name: 'Transports',
      icon: 'bus',
      marker_color: 'cyan',
      value: [1, 16, 20, 22, 65],
      isChecked: false
    },
    {
      key: 'health',
      name: 'Santé',
      icon: 'heart',
      marker_color: 'red',
      value: [25, 35, 36],
      isChecked: false
    },
  ];

  public routeForm: FormGroup;

  fromCoordinates: number[] = [];

  bikeTime: number;

  carTime: number;

  walkTime: number;

  routes: Array<{
    type: string,
    route: Route
  }> = [];

  isLoading = false;
  suggestedFeatures: FeatureCollection;
  selectedFeature: Feature;

  selectable = true;
  removable = true;

  map: L.Map;

  options = {
    layers: [
      L.tileLayer('https://{s}.tile.openstreetmap.fr/osmfr/{z}/{x}/{y}.png', {
        maxZoom: 18,
        attribution: 'Open Street Map'
      })
    ],
    zoom: 15,
    center: L.latLng(48.867424, 2.346267)
  };

  centre = L.latLng(48.867424, 2.346267);

  layers = [];

  activeRouteType = 'car';

  @Input() set from(value: number[]) {
    this.fromCoordinates = value;
    if (this.map) {
      this.initMap();
    }
  }

  @ViewChild('localityInput') localityInput: ElementRef<HTMLInputElement>;
  @ViewChild('auto') matAutocomplete: MatAutocomplete;

  constructor(public fb: FormBuilder, private geoService: GeoService) {}

  ngOnInit(): void {
    this.routeForm = this.fb.group({
      to: ['', Validators.required]
    });
    this.routeForm
      .get('to')
      .valueChanges.pipe(
        debounceTime(500),
        tap(() => {
          this.suggestedFeatures = null;
          this.isLoading = true;
        }),

        switchMap((value: string) => this.filterValue(value))
      )
      .subscribe((data) => {
        if (data) {
          this.isLoading = false;
          this.suggestedFeatures = data;
        }
      });
  }

  togglePoi(dataType: OverpassDTO) {
    if (dataType.isChecked) {
      if (dataType.layerGroup) {
        this.map.addLayer(dataType.layerGroup);
      } else {
        const layerGroup = L.layerGroup().addTo(this.map);
        dataType.layerGroup = layerGroup;

        this.geoService.getOSMFromOverpass(dataType, this.centre.lat, this.centre.lng)
        .then(response => {
          response.forEach(element => {
            const icon = this.getExtraMarker(dataType, element.cat);
            if (icon) {
              const marker = L.marker([element.lat, element.lon], {
                icon: icon
              });
              if (element.nom) {
                marker.bindTooltip(element.nom);
              }
              layerGroup.addLayer(marker);
            }
          })
        })
        .catch(
          (error) => {
            console.error(error);
          }
        );
      }
    } else {
      if (dataType.layerGroup) {
        this.map.removeLayer(dataType.layerGroup);
      }
    }
  }

  public filterValue(value: string) {
    if (!value) {
      this.isLoading = false;
      return Promise.resolve();
    } else {
      return this.geoService.suggestAdresse(value);
    }
  }

  reset(): void {
    this.selectedFeature = null;
    this.layers = [];
    this.carTime = 0;
    this.walkTime = 0;
    this.bikeTime = 0;
    this.routes = [];
    this.dataTypes.forEach(dataType => {
      dataType.isChecked = false;
      if (dataType.layerGroup) {
        this.map.removeLayer(dataType.layerGroup);
        dataType.layerGroup = null;
      }
    });
  }

  onMapReady(map: L.Map) {
    this.map = map;
    this.initMap();
  }

  private initMap() {
    this.centre = L.latLng(this.fromCoordinates[1], this.fromCoordinates[0]);
    // Ajout du marker
    this.layers.push(L.marker(this.centre, {
      icon: this.getMarker()
    }));
    this.map.setZoom(this.map.options.zoom);

  }

  private getMarker(): L.Icon {
		return L.icon({
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      tooltipAnchor: [16, -28],
      shadowSize: [41, 41],
      iconUrl : 'assets/images/markers/marker-icon.png',
      iconRetinaUrl: 'assets/images/markers/marker-icon-2x.png',
      shadowUrl: 'assets/images/markers/marker-shadow.png'
    });
  }

  private getExtraMarker(type: OverpassDTO, cat: string): L.Icon {
    // manage icon (faut bien que ça soit qq part :D)
    let icon = type.icon;
    if (cat && cat !== '') {
      switch (cat) {
        // Sorties
        case "Bar":
          icon = 'bar';
          break;
        // Transports
        case "Arrêt bus":
          icon = 'bus';
          break;
        case "Gare ferroviaire":
          icon = 'rail';
          break;
        case "Métro":
          icon = 'rail-metro';
          break;
        case "Tramway":
          icon = 'rail-light';
          break;
        // Sorties
        case "Monument historique":
          icon = 'monument';
          break;
        case "Restaurant":
          icon = 'restaurant';
          break;
        case "Théâtre":
          icon = 'theatre';
          break;
        case "Bibliothèque":
          icon = 'library';
          break;
        // Commerces
        // case "Boucherie":
        //   icon = ;
        //   break;
        case "Boulangerie":
          icon = 'bakery';
          break;
        case "Supermarché et Hypermarché":
        case "Supérette":
          icon = 'convenience';
          break;
        case "Banque":
          icon = 'bank';
          break;
        case "Bureau de poste":
          icon = 'post';
          break;
        case "Presse et Tabac":
          icon = 'library';
          break;
        // Santé
        case "Pharmacie":
          icon = 'pharmacy';
          break;
        case "Médecin généraliste":
        case "Médecin spécialiste":
          icon = 'doctor';
          break;
        default:
          break;
      }
    }
    const options = {
      prefix: '',
      innerHTML: '<img src="assets/images/markers/' + icon + '-11.svg" class="maki-icon filter-white"/>',
      markerColor: type.marker_color
    };

    return L.ExtraMarkers.icon(options as any);
  }

  calculateRoute() {
    this.routes = [];
    if (this.selectedFeature) {
      const toCoordinates = (this.selectedFeature.geometry as SimpleGeometry)
        .coordinates;
      this.geoService
        .calculRoute('bike', this.fromCoordinates, toCoordinates)
        .then((routes) => {
          this.bikeTime = routes['bike'].routes[0].time;
          this.routes.push({
            type: 'bike',
            route: routes['bike'].routes[0]
          });
        })
        .catch((error) => {
          console.error(error);
        });
      this.geoService
        .calculRoute('walk', this.fromCoordinates, toCoordinates)
        .then((routes) => {
          this.walkTime = routes['walk'].routes[0].time;
          this.routes.push({
            type: 'walk',
            route: routes['walk'].routes[0]
          });
        })
        .catch((error) => {
          console.error(error);
        });
      this.geoService
        .calculRoute('car', this.fromCoordinates, toCoordinates)
        .then((routes) => {
          this.carTime = routes['car'].routes[0].time;
          this.routes.push({
            type: 'car',
            route: routes['car'].routes[0]
          });
          this.displayRoute('car');
        })
        .catch((error) => {
          console.error(error);
        });
    }
  }

  secondsToHms(d: number) {
    if (!d) return '-';
    else if (d > 86400) return 'Plus de 1 jour';
    var h = Math.floor(d / 3600);
    var m = Math.floor((d % 3600) / 60);

    var hDisplay = h > 0 ? h + 'h' : '';
    var mDisplay = m > 0 ? m + 'mn' : '';
    return hDisplay + mDisplay;
  }

  displayRoute(type: string) {
    this.layers = [];
    this.activeRouteType = type;
    this.routes
      .filter((route) => route.type === type)
      .map((route) => route.route.sections[0])
      .forEach((featureCollection) => {
        const geojsonFeature = L.geoJSON(featureCollection.features as any);
        this.layers.push(geojsonFeature);
        this.map.fitBounds(geojsonFeature.getBounds());
      });
  }

  displayFn(f: Feature): string {
    if (f) {
      return f.properties.label;
    }
    return '';
  }

  selected(event: MatAutocompleteSelectedEvent): void {
    const viewValue = (event.option.viewValue || '').trim();
    if (viewValue && viewValue !== 'Loading...') {
      this.selectedFeature = event.option.value;
    }
    this.localityInput.nativeElement.value = '';
    this.routeForm.get('to').setValue(null);
    this.layers = [];
  }
}
