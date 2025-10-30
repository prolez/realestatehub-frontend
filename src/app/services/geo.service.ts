import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { ApiEndpointsService } from './api-endpoints.service';
import { DirectusCollection } from './dto/directus.dto';
import { GeoDTO } from './dto/geo.dto';
import { Feature, FeatureCollection } from './dto/geojson.dto';
import { DepartmentDTO, LocationDTO } from './dto/location.dto';
import { MappyRoutesDTO } from './dto/mappy.dto';
import { OverpassDTO, OverpassResponseDTO } from './dto/overpass.dto';
import { VillesVoisines } from './dto/villes-voisines.dto';

@Injectable({
  providedIn: 'root'
})
export class GeoService {

  GEOLOCATION_ERRORS = {
    'errors.location.unsupportedBrowser': 'Browser does not support location services',
    'errors.location.permissionDenied': 'You have rejected access to your location',
    'errors.location.positionUnavailable': 'Unable to determine your location',
    'errors.location.timeout': 'Service timeout has been reached'
  };

  constructor(private http: HttpClient, private endpointsService: ApiEndpointsService) { }

  /**
   * Récupération de la liste des suggestions de villes
   */
   async suggestAdresse(q: string): Promise<FeatureCollection> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<FeatureCollection>(this.endpointsService.createUrlSearchAdresseEndpoint(q))
        .toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

  }

  /**
   * Récupération de la liste des suggestions de villes
   * TODO Voir pour récupérer le nb de prog
   */
  async suggestVilles(q: string): Promise<LocationDTO[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<LocationDTO[]>>(this.endpointsService.createUrlCommunesEndpoint(q))
        .pipe(
          map(response => response.data)
        ).toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

  }

  /**
   * Récupération de la liste des suggestions de codes postaux
   */
   async suggestVillesByCP(q: string): Promise<LocationDTO[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<LocationDTO[]>>(this.endpointsService.createUrlCommunesCpEndpoint(q))
        .pipe(
          map(response => response.data)
        ).toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

  }

   /**
   * Récupération de la liste des villes voisines https://www.villes-voisines.fr/api-code-postal.php
   */
    async getVillesVoisines(cp: string): Promise<VillesVoisines[]> {
      return new Promise(async (resolve, reject) => {
        try {
          let result = await this.http.get<VillesVoisines[]>(this.endpointsService.createUrlVillesVoisinesEndpoint(cp))
          .toPromise();
          // Tricks pour contourner la merdouille de villes-voisines
          if (!Array.isArray(result)) {
            result =  Object.values(result);
          }
          resolve(result);
        } catch (error) {
          reject(error);
        }
      });

    }

  async getOSMFromOverpass(overpassDTO: OverpassDTO, lat: number, lng: number): Promise<OverpassResponseDTO[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<OverpassResponseDTO[]>(this.endpointsService.createUrlPoiEndpoint(overpassDTO, lat, lng))
        .toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

  }

  /**
   * Récupération de la liste des suggestions de départements
   */
  async suggestDepartements(q: string): Promise<DepartmentDTO[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<DepartmentDTO[]>>(this.endpointsService.createUrlDepartementsEndpoint(q))
        .pipe(
          map(response => response.data)
        ).toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

  }

  /**
   * Récupération de la liste des suggestions de départements
   */
   async suggestDepartementsByCode(q: string): Promise<DepartmentDTO[]> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<DepartmentDTO[]>>(this.endpointsService.createUrlDepartementsByCodeEndpoint(q))
        .pipe(
          map(response => response.data)
        ).toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

  }

  private stringIsNumber(value: string) {
    let x = +value; // made cast obvious for demonstration
    return x.toString() === value;
  }

  async getCommuneInseeFromCodePostal(zipcode: string, city: string): Promise<LocationDTO> {
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<DirectusCollection<LocationDTO>>(this.endpointsService.createUrlCommuneInseeEndpoint(zipcode, city))
        .pipe(
          map(response => response.data)
        ).toPromise();
        resolve(result[0]);
      } catch (error) {
        reject(error);
      }
    });
  }

  async getDepartementGeojson(code: string): Promise<Feature> {
    return new Promise(async (resolve, reject) => {
      try {
        let result = await this.http.get<Feature>(this.endpointsService.createUrlDepartementGeoJSONEndpoint(code))
        .toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });
  }

  async getCommuneGeojson(insee: string): Promise<Feature> {
    return new Promise(async (resolve, reject) => {
      try {
        let result = await this.http.get<Feature>(this.endpointsService.createUrlCommuneGeoJSONEndpoint(insee))
        .toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });
  }

  async calculRoute(providers: string, from: number[], to: number[]): Promise<MappyRoutesDTO> {
    // Mappy (voir https://www.graphhopper.com/)
    return new Promise(async (resolve, reject) => {
      try {
        const result = await this.http.get<MappyRoutesDTO>(this.endpointsService.createUrlCalculRouteEndpoint(providers, from, to))
          .toPromise();
        resolve(result);
      } catch (error) {
        reject(error);
      }
    });

  }

}
